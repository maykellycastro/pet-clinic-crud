
// ==============================
// FORMULÁRIO DE AGENDAMENTO
// ==============================

const bookingForm = document.getElementById("bookingForm");

const formMessage = document.getElementById("formMessage");

bookingForm.addEventListener("submit", function (event) {

    // Impede o recarregamento da página
    event.preventDefault();

    // Verifica se os campos foram preenchidos
    const tutor = bookingForm.querySelector('input[type="text"]');
    const pet = bookingForm.querySelectorAll('input[type="text"]')[1];

    const nomeTutor = tutor.value.trim();
    const nomePet = pet.value.trim();

    // Exibe mensagem de sucesso
    formMessage.textContent =
        `Solicitação de agendamento recebida! Obrigado, ${nomeTutor}.`;

    formMessage.style.color = "#269b70";

    // Exibe no console os dados preenchidos
    console.log("Agendamento solicitado!");

    console.log({
        tutor: nomeTutor,
        pet: nomePet
    });

    // Limpa o formulário
    bookingForm.reset();

});


// ==============================
// DATA MÍNIMA DO AGENDAMENTO
// ==============================

const dateInput = document.querySelector('input[type="date"]');

const hoje = new Date();

const ano = hoje.getFullYear();
const mes = String(hoje.getMonth() + 1).padStart(2, "0");
const dia = String(hoje.getDate()).padStart(2, "0");

const dataAtual = `${ano}-${mes}-${dia}`;

dateInput.min = dataAtual;
