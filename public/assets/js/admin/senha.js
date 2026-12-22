/* =================================
   CAMPOS DE SENHA
   Usado no login, no cadastro e na redefinição de senha.
================================= */

// Mostrar e ocultar senha
document.querySelectorAll(".toggle-password").forEach(button => {

    button.addEventListener("click", () => {

        const input = document.getElementById(button.dataset.target);
        const estavaOculta = input.type === "password";

        input.type = estavaOculta ? "text" : "password";

        button.setAttribute("aria-label", estavaOculta ? "Ocultar senha" : "Mostrar senha");

        button.innerHTML = estavaOculta
            ? '<i class="fa-regular fa-eye-slash"></i>'
            : '<i class="fa-regular fa-eye"></i>';

    });

});


// As duas senhas precisam ser iguais
const senha = document.getElementById("senha");
const confirmarSenha = document.getElementById("confirmar_senha");

if (confirmarSenha) {

    const compararSenhas = () => {
        confirmarSenha.setCustomValidity(
            senha.value === confirmarSenha.value ? "" : "As senhas não coincidem."
        );
    };

    senha.addEventListener("input", compararSenhas);
    confirmarSenha.addEventListener("input", compararSenhas);

}
