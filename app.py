import json
from flask import Flask, render_template, request, jsonify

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

@app_rick.route("/salvar_cadastro", methods=["POST"])
def salvar_cadastro():
    dados = request.get_json()
    if not dados:
        return jsonify({"sucesso": False, "mensagem": "Dados inválidos"})

    try:

        with open("dbfake.json", "r") as f:
            lista = json.load(f)
    except FileNotFoundError:
        lista = []

    lista.append(dados)

    with open("dbfake.json", "w") as f:
        json.dump(lista, f, indent=4)

    return jsonify({"sucesso": True, "mensagem": "Cadastro realizado com sucesso!"})

if __name__ == "__main__": 
     app_rick.run(port=8000, debug=True)
