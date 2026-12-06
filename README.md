
<div align="center">

# 🧠 EmotionText AI

### Understand the emotion behind the words.

**An End-to-End NLP & Deep Learning Application for Emotion Classification**

EmotionText AI analyzes short English messages and predicts one of six emotions using a trained LSTM neural network, exposed through a Flask API and an interactive web interface.

<br>

[![Python](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-Keras-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)](https://www.tensorflow.org/)
[![Flask](https://img.shields.io/badge/Backend-Flask-black?style=for-the-badge&logo=flask)](https://flask.palletsprojects.com/)
[![NLP](https://img.shields.io/badge/AI-NLP-0EA5A4?style=for-the-badge)](https://en.wikipedia.org/wiki/Natural_language_processing)
[![Status](https://img.shields.io/badge/Status-Completed-success?style=for-the-badge)](#)

<br>

**[GitHub Repository](https://github.com/ISMAILBENMEZI/Emotiontext-Ai)**

**Developed by [Ismail Ben Mezi](https://github.com/ISMAILBENMEZI)**

</div>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Project Objectives](#-project-objectives)
- [Emotion Categories](#-emotion-categories)
- [Application Features](#-application-features)
- [System Architecture](#-system-architecture)
- [Dataset](#-dataset)
- [Project Workflow](#-project-workflow)
  - [1. Data Loading and Inspection](#1-data-loading-and-inspection)
  - [2. Data Cleaning](#2-data-cleaning)
  - [3. Exploratory Data Analysis](#3-exploratory-data-analysis)
  - [4. Text Preprocessing](#4-text-preprocessing)
  - [5. Machine Learning Baseline](#5-machine-learning-baseline)
  - [6. Deep Learning Models](#6-deep-learning-models)
  - [7. Model Evaluation](#7-model-evaluation)
  - [8. Model Saving and Inference](#8-model-saving-and-inference)
  - [9. Flask API Development](#9-flask-api-development)
  - [10. Frontend Integration](#10-frontend-integration)
- [Model Results](#-model-results)
- [Technologies Used](#-technologies-used)
- [Project Structure](#-project-structure)
- [Installation and Setup](#-installation-and-setup)
- [Run the Application](#-run-the-application)
- [API Documentation](#-api-documentation)
- [Python Prediction Example](#-python-prediction-example)
- [Limitations](#-limitations)
- [Future Improvements](#-future-improvements)
- [Author](#-author)

---

## 🧠 Overview

**EmotionText AI** is a Natural Language Processing (NLP) application designed to identify emotions expressed in short English messages.

The application uses a Deep Learning model based on **Long Short-Term Memory (LSTM)** networks to classify text into six emotion categories.

Unlike a simple text classifier, this project covers the complete development pipeline, starting from raw dataset exploration and text preprocessing, through Machine Learning and Deep Learning experimentation, and ending with a deployed prediction service and interactive frontend.

The main objective is to transform an input sentence into:

- One predicted emotion.
- Six emotion probabilities.
- An interactive visual representation of the detected emotion.

The project demonstrates how NLP and Deep Learning models can be integrated into a practical web application.

## 🎯 Project Objectives

The project was developed to achieve the following objectives:

- Understand and apply fundamental NLP concepts.
- Load, inspect and clean a real-world text dataset.
- Explore emotion distributions and identify class imbalance.
- Convert textual messages into numerical representations.
- Understand the difference between TF-IDF and neural text representations.
- Build a classical Machine Learning baseline.
- Implement and compare SimpleRNN and LSTM architectures.
- Evaluate models using appropriate classification metrics.
- Save and reuse a trained Deep Learning model.
- Develop a reusable text prediction function.
- Expose the model through a Flask REST API.
- Build an interactive frontend connected to the backend.

## 💬 Emotion Categories

The model recognizes six different emotions.

| Label | Emotion | Description |
|:---:|---|---|
| 0 | 😢 Sadness | Sadness, disappointment and unhappiness |
| 1 | 😄 Joy | Happiness, excitement and positive feelings |
| 2 | ❤️ Love | Affection, care and emotional attachment |
| 3 | 😠 Anger | Anger, frustration and irritation |
| 4 | 😨 Fear | Fear, worry and anxiety |
| 5 | 😲 Surprise | Unexpected events and astonishment |

The model predicts one category and returns a probability for each of the six emotions.

## ✨ Application Features

### 🤖 Interactive Emotion Robot

The frontend includes a custom animated robot mascot that visually expresses the emotion predicted by the model.

Each emotion has its own facial expression and visual identity.

### 🎭 Emotion-Specific Animations

The robot and visual effects react to the prediction:

| Emotion | Visual Effect |
|---|---|
| Sadness | 🌧️ Falling raindrops |
| Joy | 🎉 Colorful confetti |
| Love | ❤️ Floating hearts |
| Anger | ⚡ Sparks |
| Fear | 🌩️ Lightning effects |
| Surprise | 💥 Burst effects |

### ⏳ Dynamic Loading Experience

While the backend processes the message:

- The robot cycles through different facial expressions.
- A loading animation is displayed.
- The loading state remains visible for at least two seconds.
- The final expression appears when the prediction is ready.

### 📊 Probability Visualization

The application displays the probability associated with every emotion, allowing users to inspect the model's output instead of seeing only the predicted class.

### 🛡️ Error Handling

The application handles empty input, invalid requests and prediction errors.

---

## ⚙️ System Architecture

EmotionText AI follows a simple client-server architecture.

```mermaid
flowchart TD
    A["User"] --> B["Frontend Interface"]
    B --> C["JavaScript API Client"]
    C --> D["Flask Backend"]
    D --> E["Prediction Function"]
    E --> F["Text Cleaning"]
    F --> G["Tokenization"]
    G --> H["Padding"]
    H --> I["Saved LSTM Model"]
    I --> J["Emotion Probabilities"]
    J --> K["Predicted Emotion"]
    K --> L["JSON Response"]
    L --> B
    B --> M["Robot Animation & Results"]
```

### Prediction Pipeline

1. The user enters a text message.
2. JavaScript sends the message to the Flask backend.
3. Flask calls the reusable prediction function.
4. The input text is cleaned.
5. The tokenizer converts the text into numerical sequences.
6. Padding ensures the sequence has the expected length.
7. The saved LSTM model processes the input.
8. The model generates six emotion probabilities.
9. The highest-scoring class becomes the predicted emotion.
10. Flask returns the result as JSON.
11. The frontend displays the prediction and updates the robot.

---

## 📚 Dataset

The project uses the **[Emotion Dataset – dair-ai](https://huggingface.co/datasets/dair-ai/emotion)** from Hugging Face.

The dataset contains approximately 20,000 short English messages labeled with one of six emotions.

### Dataset Distribution

| Dataset Split | Samples |
|---|---:|
| Training | 16,000 |
| Validation | 2,000 |
| Testing | 2,000 |
| **Total** | **20,000** |

### Dataset Columns

| Column | Description |
|---|---|
| `text` | Original English message |
| `label` | Numerical emotion category |

### Label Mapping

```python
emotion_labels = {
    0: "sadness",
    1: "joy",
    2: "love",
    3: "anger",
    4: "fear",
    5: "surprise"
}
```

**Important:** The training set is used to fit preprocessing components. The validation set supports model development, while the test set is reserved for final evaluation.

---

# 🔬 Project Workflow

This section describes the main stages of the project, from raw data to the final web application.

## 1. Data Loading and Inspection

The first step consists of loading the dataset and understanding its structure.

Tasks performed:

- Load the dataset from Hugging Face.
- Convert the different splits into Pandas DataFrames.
- Inspect dataset dimensions and data types.
- Display sample messages.
- Map numerical labels to emotion names.
- Check missing values and empty messages.
- Identify duplicate messages.
- Validate emotion labels.

**Objective:** Understand the dataset before applying any preprocessing operation.

## 2. Data Cleaning

Text cleaning prepares raw messages for NLP processing.

The cleaning pipeline includes:

1. Convert text to lowercase.
2. Remove URLs.
3. Remove mentions.
4. Remove punctuation.
5. Remove numerical characters.
6. Remove unnecessary whitespace.

The cleaning operations are grouped into a reusable module.

**Module:** `cleaning.py`

The same preprocessing rules must be applied during both training and prediction.

## 3. Exploratory Data Analysis

Exploratory Data Analysis (EDA) helps understand the dataset and discover patterns.

The analysis includes:

- Emotion distribution using counts and percentages.
- Identification of class imbalance.
- Message length analysis.
- Mean, median and maximum message length.
- Message length histograms.
- WordCloud visualization for each emotion.
- Identification of potentially confusing emotion categories.

**Libraries:** Pandas, Matplotlib, Seaborn and WordCloud.

**Objective:** Understand the data and identify possible challenges before training the models.

## 4. Text Preprocessing

Machine Learning and Deep Learning models require numerical input.

The project explores two main text representation approaches.

### 4.1 TF-IDF Vectorization

TF-IDF transforms text into numerical feature vectors based on word importance.

It is used for the classical Machine Learning baseline.

### 4.2 Tokenization

For recurrent neural networks, text is converted into sequences of numerical token IDs.

The preprocessing pipeline includes:

- Creating a tokenizer.
- Building the vocabulary using training data only.
- Limiting the vocabulary to 10,000 words.
- Using an Out-of-Vocabulary token.
- Converting messages into numerical sequences.
- Applying padding.
- Encoding emotion labels.
- Calculating class weights.

Example tokenizer configuration:

```python
Tokenizer(
    num_words=10000,
    oov_token="<OOV>"
)
```

**Module:** `preprocessing.py`

### Why Padding?

Messages do not all have the same length.

Padding ensures that every input sequence has a consistent size, allowing the neural network to process batches of messages.

### Why an OOV Token?

The Out-of-Vocabulary token handles words that were not included in the vocabulary built during training.

## 5. Machine Learning Baseline

Before implementing recurrent neural networks, a classical Machine Learning model is developed as a baseline.

### TF-IDF + Logistic Regression

The workflow:

1. Fit the TF-IDF vectorizer on the training text.
2. Transform training and evaluation messages.
3. Train Logistic Regression.
4. Use class weights to address class imbalance.
5. Evaluate predictions.

Evaluation metrics:

- Accuracy
- Precision
- Recall
- F1-score
- Confusion Matrix

**Objective:** Establish a reference score to compare classical Machine Learning with Deep Learning approaches.

## 6. Deep Learning Models

The project explores two recurrent neural network architectures using TensorFlow and Keras.

### 6.1 Embedding Layer

The Embedding layer transforms integer token IDs into dense numerical vectors.

Instead of treating words as simple numbers, the network learns vector representations during training.

### 6.2 SimpleRNN

SimpleRNN is a recurrent neural network that processes sequential data while maintaining a hidden state.

It provides a fundamental understanding of how recurrent networks process text sequences.

### 6.3 LSTM

Long Short-Term Memory (LSTM) is an advanced recurrent architecture designed to learn dependencies across sequences.

It uses:

- Forget Gate
- Input Gate
- Output Gate
- Cell State
- Hidden State

These mechanisms help the network retain or discard information while processing a sequence.

### General Architecture

```text
Input Text Sequence
        |
        v
   Embedding Layer
        |
        v
 Recurrent Layer
  (SimpleRNN / LSTM)
        |
        v
   Dense Output
        |
        v
  6 Emotion Classes
```

### Training Process

The models are trained using TensorFlow/Keras.

The training process includes:

- Model compilation.
- Selection of optimizer and learning rate.
- Multi-class loss function.
- Training and validation data.
- Class weights.
- Training epochs and batch size.
- Monitoring training and validation metrics.
- Saving the best model checkpoint.
- Early stopping to reduce overfitting.

**Objective:** Compare recurrent architectures and identify the most suitable model for the task.

## 7. Model Evaluation

The models are evaluated using multiple classification metrics.

| Metric | Purpose |
|---|---|
| Accuracy | Measures the proportion of correct predictions |
| Precision | Measures how many predicted positives are correct |
| Recall | Measures how many actual positives are detected |
| F1-score | Balances precision and recall |
| Confusion Matrix | Shows correct and incorrect class predictions |

The evaluation also includes:

- Comparing the baseline, SimpleRNN and LSTM.
- Inspecting classification reports.
- Identifying emotions that are easier or harder to predict.
- Analyzing incorrectly classified messages.
- Understanding model limitations.

The validation set supports model selection. The test set is used for the final evaluation of the selected model.

## 8. Model Saving and Inference

After training, the selected model and its required preprocessing artifacts are saved.

The inference pipeline requires:

- Trained Keras model (`.keras`).
- Tokenizer or vocabulary.
- Maximum sequence length.
- Emotion label mapping.

The project provides a reusable prediction function:

```python
predict_text(text)
```

This function:

1. Validates the input.
2. Cleans the text.
3. Converts it into a numerical sequence.
4. Applies padding.
5. Loads or uses the trained model.
6. Generates probabilities.
7. Returns the predicted emotion and probabilities.

## 9. Flask API Development

The trained model is integrated into a Flask backend.

The backend exposes a prediction endpoint:

```http
POST /predict
```

It receives a text message as JSON, calls the prediction function and returns the result.

This separation allows the prediction model to be reused independently from the frontend.

## 10. Frontend Integration

The frontend provides an interactive interface for users.

It communicates with Flask using JavaScript `fetch()`.

The frontend is organized into separate JavaScript modules:

| File | Responsibility |
|---|---|
| `api.js` | Sends prediction requests to Flask |
| `main.js` | Handles form submission and application flow |
| `ui.js` | Controls robot expressions, loading, animations and results |

The interface includes:

- Text input form.
- Loading animation.
- Emotion-specific robot expressions.
- Emotion-specific visual effects.
- Prediction description.
- Six emotion probabilities.
- Error messages.

---

## 📊 Model Results

The selected LSTM model achieved the following recorded test performance:

<details>
<summary><strong>View LSTM evaluation results</strong></summary>

| Metric | Result |
|---|---:|
| Test Accuracy | **90.2%** |
| Weighted F1-score | **0.90** |

</details>

### Results Interpretation

The LSTM model achieved approximately 90.2% test accuracy.

The weighted F1-score of 0.90 indicates a strong balance between precision and recall across the emotion classes, weighted by the number of examples in each class.

The confusion matrix and per-class classification report provide additional insight into the model's behavior.

**Note:** Exact baseline and SimpleRNN scores are not included here because they are not recorded in this README. The results above refer to the LSTM model.

---

## 🧰 Technologies Used

### Programming Language

- Python

### Data Processing

- Pandas
- NumPy

### Data Source

- Hugging Face Datasets

### Natural Language Processing

- Tokenization
- Vocabulary Building
- Sequence Conversion
- Padding
- TF-IDF

### Machine Learning

- Scikit-learn
- Logistic Regression
- Classification Metrics

### Deep Learning

- TensorFlow
- Keras
- Embedding
- SimpleRNN
- LSTM

### Data Visualization

- Matplotlib
- Seaborn
- WordCloud

### Backend

- Flask
- REST API
- JSON

### Frontend

- HTML5
- Tailwind CSS
- JavaScript ES6+
- SVG
- CSS Animations

### Development Tools

- Git
- GitHub
- uv
- VS Code

---

## 📁 Project Structure

```text
Emotiontext-Ai/
│
├── app/
│   ├── app.py
│   │
│   ├── templates/
│   │   └── index.html
│   │
│   └── static/
│       ├── css/
│       │
│       └── js/
│           ├── api.js
│           ├── main.js
│           └── ui.js
│
├── src/
│   ├── __init__.py
│   ├── cleaning.py
│   ├── preprocessing.py
│   ├── models.py
│   ├── evaluate.py
│   ├── train.py
│   └── predict.py
│
├── config/
│
├── data/
│   ├── raw/
│   └── processed/
│
├── models/
│
├── notebooks/
│
├── reports/
│   ├── figures/
│   └── synthese.md
│
├── pyproject.toml
├── uv.lock
├── .python-version
├── .gitignore
└── README.md
```

*Note: This tree describes the project's documented organization. Adapt optional folders and filenames to match the actual repository contents.*

---

# 🚀 Installation and Setup

Follow these steps to run the project locally.

## 1. Clone the Repository

```bash
git clone https://github.com/ISMAILBENMEZI/Emotiontext-Ai.git
```

Navigate into the project:

```bash
cd Emotiontext-Ai
```

## 2. Python Environment

The project uses Python 3.12.

Check your Python version:

```bash
python --version
```

## 3. Install Dependencies

If `pyproject.toml` and `uv.lock` are available, install the project dependencies using uv:

```bash
uv sync
```

Alternatively, activate the virtual environment.

**Windows PowerShell:**

```powershell
.venv\Scripts\Activate.ps1
```

**Linux / macOS:**

```bash
source .venv/bin/activate
```

---

# ▶️ Run the Application

From the project root directory, start the Flask application:

```bash
python -m flask --app app.app run --debug
```

Or with uv:

```bash
uv run python -m flask --app app.app run --debug
```

Once the server starts, open:

```text
http://127.0.0.1:5000
```

The application interface will be available in your browser.

**Important:** The saved model and its preprocessing artifacts must be present at the paths expected by `src/predict.py` before making predictions.

---

# 🔌 API Documentation

EmotionText AI exposes a REST API endpoint for emotion prediction.

### Endpoint

```http
POST /predict
```

### Request Headers

```http
Content-Type: application/json
```

### Request Body

```json
{
    "text": "I am really happy today!"
}
```

### Example Response

```json
{
    "emotion": "joy",
    "probabilities": {
        "sadness": 0.0002,
        "joy": 0.9909,
        "love": 0.0006,
        "anger": 0.0055,
        "fear": 0.0026,
        "surprise": 0.0002
    }
}
```

The example illustrates the response format. Actual values depend on the input text and the trained model.

### Test the API with cURL

```bash
curl -X POST http://127.0.0.1:5000/predict \
-H "Content-Type: application/json" \
-d "{\"text\":\"I am really happy today!\"}"
```

---

## 🐍 Python Prediction Example

The model can also be used directly from Python without opening the web application.

```python
from src.predict import predict_text

text = "I am really happy today!"

result = predict_text(text)

print("Predicted Emotion:", result["emotion"])

print("\nEmotion Probabilities:")

for emotion, probability in result["probabilities"].items():
    print(f"{emotion}: {probability:.4f}")
```

This function uses the same prediction pipeline as the Flask API.

---

## ⚠️ Limitations

EmotionText AI is an educational project and has several limitations:

- The model is trained on short English messages.
- Predictions may be less reliable for long texts or other languages.
- Sarcasm and context-dependent expressions can be difficult to interpret.
- Some emotions share similar vocabulary and expressions.
- The dataset may contain biases and annotation limitations.
- A model prediction does not necessarily represent the writer's actual emotional state.

**Responsible Use:** This application must not be used for psychological diagnosis, clinical decisions, recruitment decisions, surveillance or other high-impact decisions.

---

## 🔭 Future Improvements

Potential improvements for future versions:

- Add automated unit and integration tests.
- Add more detailed model evaluation visualizations.
- Experiment with additional LSTM configurations.
- Explore Bidirectional LSTM architectures.
- Integrate MLflow for experiment tracking.
- Improve API validation and error handling.
- Add model versioning.
- Explore multilingual emotion classification.
- Deploy the application to a cloud platform.
- Improve frontend accessibility and responsiveness.

---

## 👨‍💻 Author

<div align="center">

### Ismail Ben Mezi

**AI & Full Stack Developer**

YouCode – UM6P

[![GitHub](https://img.shields.io/badge/GitHub-ISMAILBENMEZI-181717?style=for-the-badge&logo=github)](https://github.com/ISMAILBENMEZI)

[![Portfolio](https://img.shields.io/badge/Portfolio-Visit-0EA5A4?style=for-the-badge)](https://ismailbenmezi.github.io/Portfolio/)

---

**EmotionText AI**

*Turning text into emotion insights through NLP and Deep Learning.*

</div>

---

<div align="center">

Made with ❤️ using Python, TensorFlow, Keras and Flask.

⭐ If you find this project interesting, consider giving it a star!

</div>
