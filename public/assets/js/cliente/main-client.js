/* =================================
   ÁREA DO CLIENTE: NAVEGAÇÃO
   As seções estão todas na mesma página e o menu mostra uma por vez.
   O endereço acompanha (#animais), então dá para voltar direto
   para a seção certa depois de salvar.
================================= */

const secoes = document.querySelectorAll(".content-section");
const linksDoMenu = document.querySelectorAll(".menu-link");
const tituloDaPagina = document.getElementById("page-title");

function mostrarSecao() {

    const id = location.hash.slice(1);
    const existe = [...secoes].some(secao => secao.id === id);
    const secaoAtual = existe ? id : "inicio";

    secoes.forEach(secao => {
        secao.classList.toggle("active", secao.id === secaoAtual);
    });

    linksDoMenu.forEach(link => {

        const ativo = link.hash === `#${secaoAtual}`;

        link.classList.toggle("active", ativo);

        if (ativo) tituloDaPagina.textContent = link.textContent.trim();

    });

    window.scrollTo(0, 0);

}

window.addEventListener("hashchange", mostrarSecao);

mostrarSecao();


/* =================================
   AGENDAMENTO: SÓ DATAS FUTURAS
================================= */

const formAgendamento = document.querySelector("#modal-agendamento form");
const campoData = formAgendamento.elements.data;
const campoHora = formAgendamento.elements.hora;

const agora = new Date();

campoData.min = [
    agora.getFullYear(),
    String(agora.getMonth() + 1).padStart(2, "0"),
    String(agora.getDate()).padStart(2, "0")
].join("-");

function conferirHorario() {

    const escolhido = new Date(`${campoData.value}T${campoHora.value}`);

    campoHora.setCustomValidity(
        escolhido <= new Date() ? "Esse horário já passou. Escolha outro." : ""
    );

}

campoData.addEventListener("input", conferirHorario);
campoHora.addEventListener("input", conferirHorario);
