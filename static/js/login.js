async function validarLogin() {
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();

    if (!email) {
        alert("Preencha o campo de e-mail.");
        return;
    }

    if (!senha) {
        alert("Preencha o campo de senha.");
        return;
    }

    if (senha.length < 6) {
        alert("A senha deve ter no mínimo 6 caracteres.");
        return;
    }
    if (!/[A-Z]/.test(senha)) {
        alert("A senha deve conter pelo menos uma letra maiúscula.");
        return;
    }
    if (!/[0-9]/.test(senha)) {
        alert("A senha deve conter pelo menos um número.");
        return;
    }
    if (!/[!@#$&]/.test(senha)) {
        alert("A senha deve conter pelo menos um caractere especial (!@#$&).");
        return;
    }

    // Envia para o servidor verificar no JSON
    const response = await fetch("/verificar_login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha })
    });

    const data = await response.json();

    if (data.status === "ok") {
        alert("Login realizado com sucesso!");
        window.location.href = "/conteudo";
    } else {
        alert("E-mail ou senha inválidos!");
    }
}
