import json
from pathlib import Path

import joblib
import numpy as np

from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.sequence import pad_sequences

from src.cleaning import clean_text
from src.config import MAX_LENGTH, EMOTION_LABELS

models_dir = Path("models")


with open(models_dir / "config.json", "r") as file:
    config = json.load(file)

best_model_name = config["best_model"]


if best_model_name == "Logistic Regression":
    baseline_data = joblib.load(models_dir / "baseline_tfidf_logreg.joblib")

    model = baseline_data["model"]
    tfidf = baseline_data["tfidf"]

else:
    model = load_model(models_dir / "best_model.keras")
    tokenizer = joblib.load(models_dir / "tokenizer.joblib")


def predict_text(text):

    if not isinstance(text , str) or not text.strip():
        return None 

    if best_model_name == "Logistic Regression":
        text_vector = tfidf.transform(text)
        probabilities = model.predict_proba(text_vector)[0]

    else :
        sequence = tokenizer.texts_to_sequences([text])

        padded_text = pad_sequences(
            sequence,
            maxlen = MAX_LENGTH,
            padding = "post",
            truncating = "post"
        )

        probabilities = model.predict(padded_text , verbose=0)[0]

    predicted_label = int(np.argmax(probabilities))

    return {
        "emotion" : EMOTION_LABELS[predicted_label],
        "probabilities" : {
            EMOTION_LABELS[i] :round(float(probabilities[i]) , 4)
            for i in range(len(EMOTION_LABELS))
        }
    }

if __name__ == "__main__":
    result = predict_text("i am very happy right now")
    print(result)