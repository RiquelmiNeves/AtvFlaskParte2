from flask import Flask, render_template, request, jsonify
import json, os

app_rick = Flask(__name__, template_folder='templates')

@app_rick.route("/")
def apresentacao():
    return render_template("apresentacao.html")

@app_rick.route("/login")
def login():
    return render_template("login.html")

@app_rick.route("/cadastro")
def cadastro():
    return render_template("cadastro.html")

@app_rick.route("/conteudo")
def conteudo():
    return render_template("conteudo.html")

@app_rick.route("/verificar_login", methods=["POST"])
def verificar_login():
    dados = request.get_json()
    email = dados.get("email")
    senha = dados.get("senha")
    caminho = "/workspaces/AtvFlaskParte2/dbfake.json"

    if not os.path.exists(caminho) or os.stat(caminho).st_size == 0:
        return jsonify({"status": "erro"})

    with open(caminho, "r") as f:
        usuarios = json.load(f)

    for u in usuarios:
        if u["email"] == email and u["senha"] == senha:
            return jsonify({"status": "ok"})

    return jsonify({"status": "erro"})

if __name__ == "__main__":
    app_rick.run(port=8000)