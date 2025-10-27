// Máscara simples de CPF: formata enquanto digita e impede mais que 11 dígitos
function aplicarMascaraCPF(el) {
    el.addEventListener('input', function(e) {
        let v = el.value.replace(/\D/g, ''); // só dígitos
        if (v.length > 11) v = v.slice(0, 11);

        // formata: 000.000.000-00
        let r = v;
        if (v.length > 9) {
            r = v.slice(0,3) + '.' + v.slice(3,6) + '.' + v.slice(6,9) + '-' + v.slice(9,11);
        } else if (v.length > 6) {
            r = v.slice(0,3) + '.' + v.slice(3,6) + '.' + v.slice(6);
        } else if (v.length > 3) {
            r = v.slice(0,3) + '.' + v.slice(3);
        }
        el.value = r;
    });

    // evita colar strings grandes com letras
    el.addEventListener('paste', function(e) {
        e.preventDefault();
        const paste = (e.clipboardData || window.clipboardData).getData('text');
        const digits = paste.replace(/\D/g, '').slice(0,11);
        el.value = digits;
        // dispara input para formatar
        el.dispatchEvent(new Event('input'));
    });
}

function validarCadastro() {
    let nome = document.getElementById("nome").value.trim();
    let cpf = document.getElementById("cpf").value.trim();
    let email = document.getElementById("email").value.trim();
    let telefone = document.getElementById("telefone").value.trim();
    let endereco = document.getElementById("endereco").value.trim();
    let senha = document.getElementById("senha").value.trim();
    let confirmaSenha = document.getElementById("confirmaSenha").value.trim();

    if (!nome || !cpf || !email || !telefone || !endereco || !senha || !confirmaSenha) {
        alert("Preencha todos os campos.");
        return;
    }

    // remove não-dígitos do CPF e checa tamanho
    const cpfDigits = cpf.replace(/\D/g, '');
    if (cpfDigits.length !== 11) {
        alert("CPF inválido. Deve ter 11 dígitos.");
        return;
    }

    // Validação básica de senha
    const temTamanhoMinimo = senha.length >= 6;
    const temMaiuscula = /[A-Z]/.test(senha);
    const temNumero = /[0-9]/.test(senha);
    const temEspecial = /[!@#$&]/.test(senha);

    if (!temTamanhoMinimo || !temMaiuscula || !temNumero || !temEspecial) {
        alert("Senha inválida. Deve ter pelo menos 6 caracteres, uma letra maiúscula, um número e um especial (!@#$&).");
        return;
    }

    if (senha !== confirmaSenha) {
        alert("A senha e a confirmação não coincidem.");
        return;
    }

    // Monta objeto e envia
    const dados = { nome, cpf, email, telefone, endereco, senha };

    fetch("/salvar_cadastro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
    })
    .then(res => res.json())
    .then(resp => {
        // usa os campos que o backend devolve: {sucesso: bool, mensagem: "..."}
        alert(resp.mensagem || (resp.msg ? resp.msg : "Resposta inesperada do servidor."));
        if (resp.sucesso) {
            document.getElementById("formCadastro").reset();
        }
    })
    .catch(err => {
        console.error(err);
        alert("Erro ao comunicar com o servidor.");
    });
}

// Inicializa máscara ao carregar o script
document.addEventListener("DOMContentLoaded", function() {
    const elCPF = document.getElementById("cpf");
    if (elCPF) aplicarMascaraCPF(elCPF);
});