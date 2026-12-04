import pandas as pd
from datasets import load_dataset

from src.config import EMOTION_LABELS


def load_data():
    dataset = load_dataset("dair-ai/emotion")


    train_df = dataset["train"].to_pandas()
    val_df = dataset["validation"].to_pandas()
    test_df = dataset["test"].to_pandas()

    train_df["emotion"] = train_df["label"].map(EMOTION_LABELS)
    val_df["emotion"] = val_df["label"].map(EMOTION_LABELS)
    test_df["emotion"] = test_df["label"].map(EMOTION_LABELS)

    return train_df , val_df , test_df

