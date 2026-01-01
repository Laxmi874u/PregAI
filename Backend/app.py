from flask import Flask, request, jsonify
from flask_cors import CORS
from chatbot import get_response

app = Flask(__name__)
CORS(app)

@app.route("/chat", methods=["POST"])
def chat():
    data = request.json
    question = data.get("question", "")
    answer = get_response(question)
    return jsonify({"answer": answer})

if __name__ == "__main__":
    app.run(debug=True)
