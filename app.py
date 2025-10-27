from flask import Flask, render_template, request, jsonify
import json, os

app = Flask(__name__, template_folder='templates', static_folder='static')

DB_PATH = os.path.join(os.path.dirname(__file__), "dbfake.json")

@app.route("/")
def apresentacao():
    return render_template("apresentacao.html")

@app.route("/login")
def login():
    return render_template("login.html")

@app.route("/cadastro")
def cadastro():
    return render_template("cadastro.html")

@app.route("/conteudo")
def conteudo():
    return render_template("conteudo.html")

# Verificação de login
@app.route("/verificar_login", methods=["POST"])
def verificar_login():
    dados = request.get_json() or {}
    email = dados.get("email")
    senha = dados.get("senha")

    if not email or not senha:
        return jsonify({"sucesso": False, "mensagem": "Email e senha são obrigatórios."})

    # Se arquivo não existir ou vazio
    if not os.path.exists(DB_PATH) or os.stat(DB_PATH).st_size == 0:
        return jsonify({"sucesso": False, "mensagem": "Nenhum usuário cadastrado."})

    with open(DB_PATH, "r", encoding="utf-8") as f:
        usuarios = json.load(f)

    for u in usuarios:
        if u.get("email") == email and u.get("senha") == senha:
            return jsonify({"sucesso": True, "nome": u.get("nome")})

    return jsonify({"sucesso": False, "mensagem": "E-mail ou senha incorretos."})

# Salvar cadastro (recebe todos os campos)
@app.route("/salvar_cadastro", methods=["POST"])
def salvar_cadastro():
    dados = request.get_json() or {}
    nome = (dados.get("nome") or "").strip()
    cpf = (dados.get("cpf") or "").strip()
    email = (dados.get("email") or "").strip()
    telefone = (dados.get("telefone") or "").strip()
    endereco = (dados.get("endereco") or "").strip()
    senha = (dados.get("senha") or "").strip()

    # Validações básicas
    if not nome or not cpf or not email or not telefone or not endereco or not senha:
        return jsonify({"sucesso": False, "mensagem": "Todos os campos são obrigatórios."})

    # Normaliza CPF: só dígitos
    cpf_digits = "".join(ch for ch in cpf if ch.isdigit())
    if len(cpf_digits) != 11:
        return jsonify({"sucesso": False, "mensagem": "CPF inválido. Deve conter 11 dígitos."})

    # Cria lista de usuários se não existir
    if not os.path.exists(DB_PATH) or os.stat(DB_PATH).st_size == 0:
        usuarios = []
    else:
        with open(DB_PATH, "r", encoding="utf-8") as f:
            try:
                usuarios = json.load(f)
            except json.JSONDecodeError:
                usuarios = []

    # Verifica duplicidade por email ou cpf
    for u in usuarios:
        if u.get("email") == email:
            return jsonify({"sucesso": False, "mensagem": "E-mail já cadastrado."})
        if "".join(ch for ch in (u.get("cpf") or "") if ch.isdigit()) == cpf_digits:
            return jsonify({"sucesso": False, "mensagem": "CPF já cadastrado."})

    # Adiciona novo usuário (armazenamos cpf com máscara removida ou guardamos como-digitado; vamos guardar com máscara padronizada)
    cpf_formatado = f"{cpf_digits[0:3]}.{cpf_digits[3:6]}.{cpf_digits[6:9]}-{cpf_digits[9:11]}"
    usuarios.append({
        "nome": nome,
        "cpf": cpf_formatado,
        "email": email,
        "telefone": telefone,
        "endereco": endereco,
        "senha": senha
    })

    # Salva no arquivo
    with open(DB_PATH, "w", encoding="utf-8") as f:
        json.dump(usuarios, f, ensure_ascii=False, indent=4)

    return jsonify({"sucesso": True, "mensagem": "Cadastro realizado com sucesso!"})

if __name__ == "__main__":
    app.run(debug=True, port=8000)