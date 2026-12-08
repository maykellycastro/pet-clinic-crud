
const recoveryForm = document.getElementById("recoveryForm");
const emailInput = document.getElementById("email");
const message = document.getElementById("message");
const submitButton = recoveryForm.querySelector("button");

recoveryForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = emailInput.value.trim();

    message.className = "message";
    message.textContent = "";

    if (!email) {
        message.textContent = "Por favor, informe seu e-mail.";
        message.classList.add("error");
        return;
    }

    if (!emailInput.checkValidity()) {
        message.textContent = "Digite um endereço de e-mail válido.";
        message.classList.add("error");
        return;
    }

    submitButton.disabled = true;
    submitButton.innerHTML = 'Enviando... <i class="fa-solid fa-spinner fa-spin"></i>';

    // Simulação visual: ainda não envia e-mail de verdade.
    setTimeout(() => {
        message.textContent =
            "Solicitação simulada! Na próxima etapa, conectaremos essa tela ao sistema de recuperação de senha.";

        message.classList.add("success");

        submitButton.disabled = false;
        submitButton.innerHTML =
            'Enviar instruções <i class="fa-solid fa-paper-plane"></i>';

    }, 1000);
});
