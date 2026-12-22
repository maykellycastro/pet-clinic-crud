/* =================================
   TELAS DE CADASTRO (CRUD)

   Abre e fecha modais, preenche o formulário de edição, confirma
   exclusão e filtra as listas. Não salva nada: quem salva é o
   formulário, enviado por POST para o arquivo que está no "action".
   Este arquivo continua igual depois que o PHP entrar.

   Cada item de uma lista é um elemento com data-registro e um data-*
   para cada campo do formulário:

   <tr data-registro data-id="1" data-nome="Maria Silva">

   O data-nome preenche o <input name="nome">, e assim por diante.
================================= */


/* =================================
   AVISOS
================================= */

const aviso = document.getElementById("aviso");
let tempoDoAviso;

function esconderAvisoDepois() {
    clearTimeout(tempoDoAviso);
    tempoDoAviso = setTimeout(() => aviso.replaceChildren(), 5000);
}

function mostrarAviso(texto) {
    aviso.textContent = texto;
    esconderAvisoDepois();
}

// Se a página já chegou com um aviso escrito, ele também some sozinho
if (aviso && aviso.textContent.trim()) {
    esconderAvisoDepois();
}


/* =================================
   MODAIS
================================= */

function abrirModal(modal, registro) {

    const formulario = modal.querySelector("form");
    const titulo = modal.querySelector("[data-titulo]");

    formulario.reset();

    // O reset() não limpa campos escondidos, por isso o id é tratado à parte
    formulario.elements.id.value = registro ? registro.dataset.id : "";

    if (titulo && modal.dataset.tituloNovo) {
        titulo.textContent = registro
            ? modal.dataset.tituloEditar
            : modal.dataset.tituloNovo;
    }

    if (registro) {

        for (const campo of formulario.elements) {
            if (campo.name in registro.dataset) {
                campo.value = registro.dataset[campo.name];
            }
        }

        modal.querySelectorAll("[data-nome-registro]").forEach(elemento => {
            elemento.textContent = registro.dataset.nome;
        });

    }

    modal.showModal();

}

document.addEventListener("click", event => {

    // Abrir: o botão diz qual modal quer em data-abrir="id-do-modal"
    const botaoAbrir = event.target.closest("[data-abrir]");

    if (botaoAbrir) {
        const modal = document.getElementById(botaoAbrir.dataset.abrir);
        const registro = botaoAbrir.closest("[data-registro]");

        abrirModal(modal, registro);
        return;
    }

    // Fechar: botão com data-fechar
    event.target.closest("[data-fechar]")?.closest("dialog").close();

});

// Clicar no fundo escuro também fecha
document.addEventListener("mousedown", event => {
    if (event.target.matches("dialog")) event.target.close();
});

// Links como clientes.html#novo já abrem o formulário de cadastro
if (location.hash === "#novo") {
    document.querySelector("[data-novo]")?.click();
    history.replaceState(null, "", location.pathname + location.search);
}


/* =================================
   BUSCA E FILTRO
================================= */

const campoBusca = document.querySelector("[data-busca]");
const campoFiltro = document.querySelector("[data-filtro]");
const contador = document.querySelector("[data-contador]");
const listaVazia = document.querySelector("[data-vazio]");

// "João" e "joao" devem dar o mesmo resultado
function normalizar(texto) {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

function filtrarLista() {

    if (!contador) return;

    const termo = normalizar(campoBusca.value.trim());
    const filtro = campoFiltro ? campoFiltro.value : "";

    let encontrados = 0;

    document.querySelectorAll("[data-registro]").forEach(registro => {

        const combinaBusca = normalizar(registro.textContent).includes(termo);

        const combinaFiltro =
            !filtro || registro.dataset[campoFiltro.dataset.filtro] === filtro;

        registro.hidden = !(combinaBusca && combinaFiltro);

        if (!registro.hidden) encontrados++;

    });

    contador.textContent = encontrados === 1
        ? `1 ${contador.dataset.singular}`
        : `${encontrados} ${contador.dataset.plural}`;

    listaVazia.hidden = encontrados > 0;

}

campoBusca?.addEventListener("input", filtrarLista);
campoFiltro?.addEventListener("change", filtrarLista);

filtrarLista();
