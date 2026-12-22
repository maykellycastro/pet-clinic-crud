/* =================================
   MODO DEMONSTRAÇÃO

   Imita o back-end enquanto o PHP não existe: intercepta o envio
   dos formulários e altera só o que está na tela. Nada é gravado,
   então tudo volta ao início quando a página é recarregada.

   Quando o PHP de uma página estiver pronto, apague nela a linha
   <script src=".../demo.js"></script>. Os formulários passam a ser
   enviados de verdade para o arquivo do "action".

   Os atributos data-demo-*, data-campo, data-formato, data-opcao
   e data-sem-valor só são usados aqui e podem ser apagados junto.
================================= */

const reais = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

// Guarda uma cópia do primeiro item de cada lista, para criar os novos
const modelos = {};

document.querySelectorAll("form[data-demo-lista]").forEach(formulario => {
    const id = formulario.dataset.demoLista;
    const primeiro = document.querySelector(`#${id} [data-registro]`);

    modelos[id] = primeiro.cloneNode(true);
});


function avisarDemo(texto) {
    mostrarAviso(texto);

    const nota = document.createElement("small");
    nota.textContent = "Modo demonstração: volta ao início ao recarregar a página.";
    aviso.append(nota);
}


// O texto que aparece na lista para o valor digitado no formulário
function textoDoCampo(campo, celula) {

    if (campo.tagName === "SELECT") {
        const opcao = campo.selectedOptions[0];
        return opcao.dataset[celula.dataset.opcao] ?? opcao.text;
    }

    if (!campo.value) return celula.dataset.semValor ?? "Não informado";

    if (campo.type === "date") return campo.value.split("-").reverse().join("/");

    if (celula.dataset.formato === "moeda") return reais.format(campo.value);

    if (celula.dataset.formato === "kg") {
        return `${Number(campo.value).toLocaleString("pt-BR")} kg`;
    }

    return campo.value;

}


function preencherRegistro(registro, formulario) {

    for (const campo of formulario.elements) {

        if (!campo.name) continue;

        registro.dataset[campo.name] = campo.value;

        registro.querySelectorAll(`[data-campo="${campo.name}"]`).forEach(celula => {

            celula.textContent = textoDoCampo(campo, celula);

            if (campo.name === "status") {
                celula.className = `status ${campo.value.toLowerCase()}`;
            }

        });

    }

}


function buscarRegistro(formulario) {
    const { demoLista } = formulario.dataset;
    const id = formulario.elements.id.value;

    return document.querySelector(`#${demoLista} [data-registro][data-id="${id}"]`);
}


/* =================================
   O QUE CADA FORMULÁRIO FAZ
================================= */

const acoes = {

    salvar(formulario) {

        let registro = buscarRegistro(formulario);

        if (!registro) {

            const lista = document.getElementById(formulario.dataset.demoLista);
            const ids = [...lista.children].map(item => Number(item.dataset.id));

            formulario.elements.id.value = Math.max(0, ...ids) + 1;

            registro = modelos[lista.id].cloneNode(true);

            // Dados que não vêm do formulário começam com um valor padrão
            registro.querySelectorAll("[data-demo-novo]").forEach(celula => {
                celula.textContent = celula.dataset.demoNovo;

                if (celula.matches(".status")) {
                    registro.dataset.status = celula.dataset.demoNovo;
                    celula.className = `status ${celula.dataset.demoNovo.toLowerCase()}`;
                }
            });

            lista.prepend(registro);

        }

        preencherRegistro(registro, formulario);
        avisarDemo(formulario.dataset.demoAviso);

    },

    excluir(formulario) {
        buscarRegistro(formulario).remove();
        avisarDemo(formulario.dataset.demoAviso);
    },

    cancelar(formulario) {

        const registro = buscarRegistro(formulario);
        const status = registro.querySelector(".status");

        registro.dataset.status = "Cancelada";
        status.textContent = "Cancelada";
        status.className = "status cancelada";

        avisarDemo(formulario.dataset.demoAviso);

    },

    // Login: sem banco de dados, quem decide a página é o começo do e-mail
    entrar(formulario) {

        const ehAdmin = formulario.elements.email.value.startsWith("admin");

        location.href = ehAdmin ? "dashboard.html" : "../cliente/main-client.html";

    },

    // Cadastro e recuperação de senha
    mensagem(formulario) {

        const mensagem = formulario.querySelector(".form-message");

        mensagem.textContent = formulario.dataset.demoAviso;
        mensagem.classList.add("success");

        formulario.reset();

    },

    perfil(formulario) {

        const partes = formulario.elements.nome.value.trim().split(/\s+/);

        const textos = {
            "nome": partes.join(" "),
            "primeiro-nome": partes[0],
            "iniciais": partes.slice(0, 2).map(parte => parte[0]).join("").toUpperCase()
        };

        document.querySelectorAll("[data-perfil]").forEach(elemento => {
            elemento.textContent = textos[elemento.dataset.perfil];
        });

        avisarDemo(formulario.dataset.demoAviso);

    },

    // Carrinho da página inicial (funções do script.js)
    pedido() {
        esvaziarCarrinho("Pedido enviado! Nesta demonstração ele não fica gravado.");
    }

};


document.addEventListener("submit", event => {

    const formulario = event.target;
    const acao = acoes[formulario.dataset.demo];

    if (!acao || event.defaultPrevented) return;

    event.preventDefault();

    acao(formulario);

    // O carrinho fica aberto para mostrar a confirmação do pedido
    if (formulario.dataset.demoLista) formulario.closest("dialog").close();

    if (typeof filtrarLista === "function") filtrarLista();

    atualizarAreaDoCliente();

});


/* =================================
   ÁREA DO CLIENTE
   Com o PHP, estes números e resumos já virão prontos do banco.
================================= */

function atualizarAreaDoCliente() {

    const listaAnimais = document.querySelector(".pets-grid");

    if (!listaAnimais) return;

    const animais = [...listaAnimais.children];
    const agendamentos = [...document.querySelectorAll("#lista-agendamentos [data-registro]")];
    const comStatus = status => agendamentos.filter(item => item.dataset.status === status);

    const totais = {
        "animais": animais.length,
        "agendamentos": agendamentos.length,
        "pendentes": comStatus("Pendente").length,
        "confirmadas": comStatus("Confirmada").length,
        "realizadas": comStatus("Realizada").length
    };

    document.querySelectorAll("[data-total]").forEach(elemento => {
        elemento.textContent = totais[elemento.dataset.total];
    });

    // Resumo "Meus animais" da tela inicial
    const linhaAnimal = document.querySelector("#modelo-resumo-animal");

    document.getElementById("resumo-animais").replaceChildren(...animais.map(animal => {
        const linha = linhaAnimal.content.cloneNode(true);

        linha.firstElementChild.dataset.especie = animal.dataset.especie;
        linha.querySelector("strong").textContent = animal.dataset.nome;
        linha.querySelector("small").textContent =
            [animal.dataset.especie, animal.dataset.raca].filter(Boolean).join(", ");

        return linha;
    }));

    // Resumo "Próximos agendamentos"
    const linhaAgendamento = document.querySelector("#modelo-resumo-agendamento");

    const proximos = [...comStatus("Pendente"), ...comStatus("Confirmada")]
        .sort((a, b) => (a.dataset.data + a.dataset.hora).localeCompare(b.dataset.data + b.dataset.hora))
        .slice(0, 3);

    document.getElementById("resumo-agendamentos").replaceChildren(...proximos.map(item => {
        const linha = linhaAgendamento.content.cloneNode(true);
        const [ano, mes, dia] = item.dataset.data.split("-");
        const animal = item.querySelector('[data-campo="animal_id"]').textContent;
        const status = linha.querySelector(".status");

        linha.querySelector("strong").textContent = `${item.dataset.servico} para ${animal}`;
        linha.querySelector("small").textContent = `${dia}/${mes}/${ano} às ${item.dataset.hora}`;
        status.textContent = item.dataset.status;
        status.classList.add(item.dataset.status.toLowerCase());

        return linha;
    }));

    // Animais que podem ser escolhidos no agendamento
    const seletor = document.querySelector('#modal-agendamento [name="animal_id"]');

    seletor.replaceChildren(
        new Option("Escolha um animal", ""),
        ...animais.map(animal => new Option(animal.dataset.nome, animal.dataset.id))
    );

}


/* =================================
   DICA NA TELA DE LOGIN
================================= */

const formularioLogin = document.querySelector('[data-demo="entrar"]');

if (formularioLogin) {

    const dica = document.createElement("p");

    dica.className = "demo-dica";
    dica.innerHTML =
        "<strong>Demonstração:</strong> entre com admin@petvida.com.br para ver o painel da clínica. " +
        "Qualquer outro e-mail abre a área do cliente. A senha pode ser qualquer uma.";

    formularioLogin.before(dica);

}
