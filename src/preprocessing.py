import numpy as np

from tensorflow.keras.preprocessing.text import Tokenizer
from tensorflow.keras.preprocessing.sequence import pad_sequences
from tensorflow.keras.utils import to_categorical

from sklearn.utils.class_weight import compute_class_weight

from src.config import VOCAB_SIZE, MAX_LENGTH, NUM_CLASSES


def prepare_data(train_df, val_df, test_df):

    tokenizer = Tokenizer(num_words=VOCAB_SIZE, oov_token="<oov>")

    tokenizer.fit_on_texts(train_df["clean_text"])

    X_train = tokenizer.texts_to_sequences(train_df["clean_text"])
    X_val = tokenizer.texts_to_sequences(val_df["clean_text"])
    X_test = tokenizer.texts_to_sequences(test_df["clean_text"])

    X_train = pad_sequences(
        X_train, maxlen=MAX_LENGTH, padding="post", truncating="post"
    )
    X_val = pad_sequences(X_val, maxlen=MAX_LENGTH, padding="post", truncating="post")
    X_test = pad_sequences(X_test, maxlen=MAX_LENGTH, padding="post", truncating="post")

    y_train = to_categorical(train_df["label"], num_classes=NUM_CLASSES)
    y_val = to_categorical(val_df["label"], num_classes=NUM_CLASSES)
    y_test = to_categorical(test_df["label"], num_classes=NUM_CLASSES)

    weights = compute_class_weight(
        class_weight="balanced",
        classes=np.unique(train_df["label"]),
        y=train_df["label"],
    )

    class_weights = dict(enumerate(weights))

    return {
        "X_train": X_train,
        "X_val": X_val,
        "X_test": X_test,
        "y_train": y_train,
        "y_val": y_val,
        "y_test": y_test,
        "tokenizer": tokenizer,
        "class_weights": class_weights,
    }


