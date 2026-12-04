import json
import time
from pathlib import Path

import joblib
import numpy as np
import pandas as pd

from tensorflow.keras.callbacks import EarlyStopping, ModelCheckpoint

from src.config import VOCAB_SIZE, MAX_LENGTH, NUM_CLASSES, EMOTION_LABELS
from src.data_loader import load_data
from src.cleaning import clean_text
from src.preprocessing import prepare_data
from src.models import build_baseline, build_rnn, build_lstm
from src.evaluate import evaluate_model, plot_confusion_matrix

from sklearn.metrics import accuracy_score, f1_score


def remove_duplicates(train_df, val_df, test_df):

    def clean_split(df):
        df = df.dropna(subset=["text", "label"]).copy()
        df["text"] = df["text"].astype(str)
        df = df[df["text"].str.strip() != ""]
        df = df[df["label"].between(0, 5)]

        label_counts = df.groupby("text")["label"].nunique()
        conflicting_texts = label_counts[label_counts > 1].index

        df = df[~df["text"].isin(conflicting_texts)]
        df = df.drop_duplicates(subset=["text", "label"])

        return df

    train_df = clean_split(train_df)
    val_df = clean_split(val_df)
    test_df = clean_split(test_df)

    test_texts = set(test_df["text"])
    val_df = val_df[~val_df["text"].isin(test_texts)]

    val_texts = set(val_df["text"])

    train_df = train_df[~train_df["text"].isin(val_texts | test_texts)]

    return train_df, val_df, test_df


def main():

    Path("models").mkdir(parents=True, exist_ok=True)

    train_df, val_df, test_df = load_data()

    train_df, val_df, test_df = remove_duplicates(train_df, val_df, test_df)

    for df in [train_df, val_df, test_df]:
        df["clean_text"] = df["text"].apply(clean_text)

    data = prepare_data(train_df, val_df, test_df)

    X_train = data["X_train"]
    X_val = data["X_val"]
    X_test = data["X_test"]

    y_train = data["y_train"]
    y_val = data["y_val"]
    y_test = data["y_test"]

    class_weights = data["class_weights"]

    tfidf, baseline_model = build_baseline(class_weights)

    X_train_tfidf = tfidf.fit_transform(train_df["clean_text"])
    X_val_tfidf = tfidf.transform(val_df["clean_text"])

    baseline_model.fit(X_train_tfidf, train_df["label"])

    y_pred_baseline = baseline_model.predict(X_val_tfidf)

    model_rnn = build_rnn()

    early_stopping_rnn = EarlyStopping(
        monitor="val_loss",
        patience=3,
        restore_best_weights=True,
    )

    checkpoint_rnn = ModelCheckpoint(
        "models/best_rnn.keras",
        monitor="val_loss",
        save_best_only=True,
    )

    start_time = time.time()

    model_rnn.fit(
        X_train,
        y_train,
        validation_data=(X_val, y_val),
        epochs=15,
        batch_size=64,
        class_weight=class_weights,
        callbacks=[early_stopping_rnn, checkpoint_rnn],
    )

    print("SimpleRNN Training Time:", round(time.time() - start_time, 2), "seconds")

    y_pred_rnn = np.argmax(model_rnn.predict(X_val), axis=1)

    model_lstm = build_lstm()

    early_stopping_lstm = EarlyStopping(
        monitor="val_loss", patience=3, restore_best_weights=True
    )

    checkpoint_lstm = ModelCheckpoint(
        "models/best_lstm.keras", monitor="val_loss", save_best_only=True
    )

    model_lstm.fit(
        X_train,
        y_train,
        validation_data=(X_val, y_val),
        epochs=15,
        batch_size=64,
        class_weight=class_weights,
        callbacks=[early_stopping_lstm, checkpoint_lstm],
    )

    print("LSTM Training Time:", round(time.time() - start_time, 2), "seconds")

    y_pred_lstm = np.argmax(model_lstm.predict(X_val), axis=1)

    results = {
        "Model": ["Logistic Regression", "RNN", "LSTM"],
        "Accuracy": [
            accuracy_score(val_df["label"], y_pred_baseline),
            accuracy_score(val_df["label"], y_pred_rnn),
            accuracy_score(val_df["label"], y_pred_lstm),
        ],
        "F1-Score": [
            f1_score(val_df["label"], y_pred_baseline, average="weighted"),
            f1_score(val_df["label"], y_pred_rnn, average="weighted"),
            f1_score(val_df["label"], y_pred_lstm, average="weighted"),
        ],
    }

    results_df = pd.DataFrame(results)

    print("\nValidation Results:")
    print(results_df)

    best_model_name = results_df.loc[results_df["F1-Score"].idxmax(), "Model"]

    print("\nBest Model:", best_model_name)

    if best_model_name == "LSTM":
        best_model = model_lstm
        y_pred_test = np.argmax(model_lstm.predict(X_test), axis=1)
        best_model.save("models/best_model.keras")
    elif best_model_name == "RNN":
        best_model = model_rnn
        y_pred_test = np.argmax(model_rnn.predict(X_test), axis=1)
        best_model.save("models/best_model.keras")

    else:
        best_model = baseline_model
        y_pred_test = baseline_model.predict(tfidf.transform(X_test["clean_text"]))

    print("\nFinal Test Results:")
    evaluate_model(test_df["label"], y_pred_test)

    plot_confusion_matrix(
        test_df["label"],
        y_pred_test,
        title=f"{best_model_name} - Test Confusion Matrix",
    )

    joblib.dump(
        {"model": baseline_model, "tfidf": tfidf}, "models/baseline_tfidf_logreg.joblib"
    )

    joblib.dump(data["tokenizer"], "models/tokenizer.joblib")

    with open("models/vocab.json", "w") as file:
        json.dump(data["tokenizer"].word_index, file)

    config = {
        "vocab_size": VOCAB_SIZE,
        "max_length": MAX_LENGTH,
        "num_classes": NUM_CLASSES,
        "emotion_labels": EMOTION_LABELS,
        "best_model": best_model_name,
    }

    with open("models/config.json", "w") as file:
        json.dump(config, file, indent=4)


if __name__ == "__main__":
    main()
