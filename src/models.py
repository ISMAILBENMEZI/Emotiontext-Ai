from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Embedding, SimpleRNN, LSTM, Dense, Dropout

from src.config import VOCAB_SIZE, MAX_LENGTH, NUM_CLASSES


def build_baseline(class_weights):
    tfidf = TfidfVectorizer(max_features=10000)

    model = LogisticRegression(
        class_weight=class_weights, max_iter=1000, random_state=42
    )

    return tfidf, model


def build_rnn():
    model = Sequential(
        [
            Embedding(input_dim=VOCAB_SIZE, output_dim=128),
            SimpleRNN(64),
            Dropout(0.3),
            Dense(NUM_CLASSES, activation="softmax"),
        ]
    )

    model.build(input_shape=(None, MAX_LENGTH))

    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=0.001),
        loss="categorical_crossentropy",
        metrics=["accuracy"],
    )

    return model


def build_lstm():
    model = Sequential(
        [
            Embedding(input_dim=VOCAB_SIZE, output_dim=128),
            LSTM(64),
            Dropout(0.3),
            Dense(NUM_CLASSES, activation="softmax"),
        ]
    )

    model.build(input_shape=(None, MAX_LENGTH))

    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=0.001),
        loss="categorical_crossentropy",
        metrics=["accuracy"],
    )

    return model
