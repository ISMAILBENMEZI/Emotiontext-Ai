from flask import Flask , request , jsonify, render_template


from src.predict import predict_text


app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")

@app.route("/predict", methods=["Post"])
def predict():
    data = request.get_json()

    if not data or "text" not in data:
        return jsonify({"error" : "Text is required"}) , 400

    text = data["text"]

    result = predict_text(text)

    if result is None:
        return jsonify({"error" : "Invalid text"}) , 400

    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=True)