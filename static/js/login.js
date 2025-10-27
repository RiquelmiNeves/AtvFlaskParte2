async function validarLogin() {
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();

    if (!email || !senha) {
        alert("Preencha todos os campos!");
        return;
    }

    try {
        const response = await fetch("/verificar_login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, senha })
        });

        const data = await response.json();
        console.log("Resposta do servidor:", data);

        if (data.status === "ok") {
            alert("Bem-vindo, " + data.nome + "!");
            window.location.href = "/conteudo";
        } else {
            alert(data.msg);
        }
    } catch (error) {
        console.error("Erro ao verificar login:", error);
        alert("Erro ao conectar com o servidor.");
    }
}