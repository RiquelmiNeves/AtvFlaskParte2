function validarCadastro() {
    let nome = document.getElementById("nome").value.trim();
    let cpf = document.getElementById("cpf").value.trim();
    let email = document.getElementById("email").value.trim();
    let telefone = document.getElementById("telefone").value.trim();
    let endereco = document.getElementById("endereco").value.trim();
    let senha = document.getElementById("senha").value.trim();
    let confirmaSenha = document.getElementById("confirmaSenha").value.trim();

    if (!nome) {
        alert("Por favor, preencha o nome completo.");
        return;
    }
    if (!cpf) {
        alert("Por favor, preencha o CPF.");
        return;
    }
    if (!email) {
        alert("Por favor, preencha o e-mail.");
        return;
    }
    if (!telefone) {
        alert("Por favor, preencha o telefone.");
        return;
    }
    if (!endereco) {
        alert("Por favor, preencha o endereço.");
        return;
    }
    if (!senha) {
        alert("Por favor, preencha a senha.");
        return;
    }

    // --- Validação da senha ---
    const temTamanhoMinimo = senha.length >= 6;
    const temMaiuscula = /[A-Z]/.test(senha);
    const temNumero = /[0-9]/.test(senha);
    const temEspecial = /[!@#$&]/.test(senha);

    if (!temTamanhoMinimo) {
        alert("A senha deve ter pelo menos 6 caracteres.");
        return;
    }
    if (!temMaiuscula) {
        alert("A senha deve conter pelo menos uma letra maiúscula.");
        return;
    }
    if (!temNumero) {
        alert("A senha deve conter pelo menos um número.");
        return;
    }
    if (!temEspecial) {
        alert("A senha deve conter pelo menos um caractere especial (!@#$&).");
        return;
    }

    if (senha !== confirmaSenha) {
        alert("A senha e a confirmação não coincidem.");
        return;
    }

    // Se tudo estiver certo, envia pro backend
    salvarCadastro({ nome, cpf, email, telefone, endereco, senha });
}

// --- Envio dos dados para o backend ---
function salvarCadastro(dados) {
    fetch("/salvar_cadastro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
    })
    .then(res => res.json())
    .then(resp => {
        alert(resp.mensagem);
        if (resp.sucesso) {
            document.getElementById("formCadastro").reset();
        }
    });
}
