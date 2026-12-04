import matplotlib.pyplot as plt
import seaborn as sns

from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

from src.config import EMOTION_LABELS



def evaluate_model(y_true , y_pred):
    print("Accuracy:", accuracy_score(y_true, y_pred))

    print("\nClassification Report:\n")

    print(classification_report(
        y_true,
        y_pred,
        target_names=list(EMOTION_LABELS.values())
    ))


def plot_confusion_matrix(y_true , y_pred , title="Confusion Matrix"):

    cm = confusion_matrix(y_true , y_pred)

    plt.figure(figsize=(8 , 6))

    sns.heatmap(
        cm,
        annot=True,
        cmap="Blues",
        fmt="d",
        xticklabels=list(EMOTION_LABELS.values()),
        yticklabels=list(EMOTION_LABELS.values())
    )

    plt.xlabel("Predicted Label")
    plt.ylabel("True Label")
    plt.title(title)
    plt.show()

