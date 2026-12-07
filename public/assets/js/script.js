
/* =================================
   CONFIGURAÇÕES
================================= */

const moeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

let carrinho = [];


/* =================================
   FILTRO DE PRODUTOS
================================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove a classe active dos outros botões 
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const categoria = button.dataset.filter;

        products.forEach(product => {

            const categoriaProduto = product.dataset.category;

            if (categoria === "todos" || categoria === categoriaProduto) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }

        });

    });

});


/* =================================
   FILTRO PELAS CATEGORIAS DO INÍCIO
================================= */

const categoryCards = document.querySelectorAll(".category-card");

categoryCards.forEach(card => {

    card.addEventListener("click", () => {

        const categoria = card.dataset.category;

        filterButtons.forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.filter === categoria
            );

        });

        products.forEach(product => {

            product.style.display =
                product.dataset.category === categoria
                    ? "block"
                    : "none";

        });

    });

});


/* =================================
   ELEMENTOS DO CARRINHO
================================= */

// const cartButton = document.getElementById("cartButton");
// const cartOverlay = document.getElementById("cartOverlay");
// const closeCart = document.getElementById("closeCart");

// const cartItems = document.getElementById("cartItems");
// const cartCount = document.getElementById("cartCount");
// const cartTotal = document.getElementById("cartTotal");

// const checkoutButton = document.getElementById("checkoutButton");


/* =================================
   ABRIR E FECHAR CARRINHO
================================= */

// cartButton.addEventListener("click", () => {
//     cartOverlay.classList.add("active");
// });

// closeCart.addEventListener("click", () => {
//     cartOverlay.classList.remove("active");
// });

// cartOverlay.addEventListener("click", event => {

//     if (event.target === cartOverlay) {
//         cartOverlay.classList.remove("active");
//     }

// });

// Fecha com a tecla ESC
// document.addEventListener("keydown", event => {

//     if (event.key === "Escape") {
//         cartOverlay.classList.remove("active");
//     }

// });


/* =================================
   ADICIONAR PRODUTOS
================================= */

// const addButtons = document.querySelectorAll(".add-cart");

// addButtons.forEach(button => {

//     button.addEventListener("click", () => {

//         const nome = button.dataset.name;
//         const preco = Number(button.dataset.price);

//         const produtoExistente = carrinho.find(item => {
//             return item.nome === nome;
//         });

//         if (produtoExistente) {

//             produtoExistente.quantidade++;

//         } else {

//             carrinho.push({
//                 nome: nome,
//                 preco: preco,
//                 quantidade: 1
//             });

//         }

//         atualizarCarrinho();

//         // Pequeno feedback visual
//         const textoOriginal = button.innerHTML;

//         button.innerHTML = '<i class="fa-solid fa-check"></i>';

//         setTimeout(() => {
//             button.innerHTML = textoOriginal;
//         }, 700);

//     });

// });


/* =================================
   ATUALIZAR CARRINHO
================================= */

// function atualizarCarrinho() {

//     cartItems.innerHTML = "";

//     let total = 0;
//     let quantidadeTotal = 0;

//     if (carrinho.length === 0) {

//         cartItems.innerHTML = `
//             <p class="empty-cart">
//                 Seu carrinho está vazio.
//             </p>
//         `;

//     }

//     carrinho.forEach((produto, index) => {

//         const subtotal = produto.preco * produto.quantidade;

//         total += subtotal;
//         quantidadeTotal += produto.quantidade;

//         const item = document.createElement("div");

//         item.classList.add("cart-item");

//         item.innerHTML = `

//             <div>
//                 <h4>${produto.nome}</h4>

//                 <p>${moeda.format(produto.preco)}</p>
//             </div>

//             <div class="cart-item-actions">

//                 <button
//                     class="decrease-item"
//                     data-index="${index}"
//                     aria-label="Diminuir quantidade"
//                 >-</button>

//                 <span>${produto.quantidade}</span>

//                 <button
//                     class="increase-item"
//                     data-index="${index}"
//                     aria-label="Aumentar quantidade"
//                 >+</button>

//                 <button
//                     class="remove-item"
//                     data-index="${index}"
//                     aria-label="Remover produto"
//                 >
//                     <i class="fa-solid fa-trash"></i>
//                 </button>

//             </div>

//         `;

//         cartItems.appendChild(item);

//     });

//     cartCount.textContent = quantidadeTotal;

//     cartTotal.textContent = moeda.format(total);

// }


/* =================================
   ALTERAR QUANTIDADE E REMOVER
================================= */

// cartItems.addEventListener("click", event => {

//     const index = Number(
//         event.target.closest("button")?.dataset.index
//     );

//     if (!Number.isInteger(index) || !carrinho[index]) {
//         return;
//     }

//     const button = event.target.closest("button");

//     if (button.classList.contains("increase-item")) {

//         carrinho[index].quantidade++;

//     }

//     else if (button.classList.contains("decrease-item")) {

//         carrinho[index].quantidade--;

//         if (carrinho[index].quantidade <= 0) {
//             carrinho.splice(index, 1);
//         }

//     }

//     else if (button.classList.contains("remove-item")) {

//         carrinho.splice(index, 1);

//     }

//     atualizarCarrinho();

// });


/* =================================
   FINALIZAR PEDIDO
================================= */

// checkoutButton.addEventListener("click", () => {

//     if (carrinho.length === 0) {

//         alert("Seu carrinho está vazio!");

//         return;

//     }

//     const total = carrinho.reduce((soma, produto) => {

//         return soma + produto.preco * produto.quantidade;

//     }, 0);

//     const resumo = carrinho.map(produto => {

//         return `${produto.nome} - ${produto.quantidade} unidade(s)`;

//     }).join("\n");

//     alert(
//         "PEDIDO SIMULADO COM SUCESSO!\n\n" +
//         resumo +
//         "\n\nTotal: " + moeda.format(total) +
//         "\n\nEsta é uma demonstração. Nenhum pagamento foi realizado."
//     );

//     carrinho = [];

//     atualizarCarrinho();

//     cartOverlay.classList.remove("active");

// });


/* =================================
   FORMULÁRIO DE AGENDAMENTO
================================= */

const bookingForm = document.getElementById("bookingForm");

const formMessage = document.getElementById("formMessage");

bookingForm.addEventListener("submit", event => {

    event.preventDefault();

    const tutor = document.getElementById("tutor").value.trim();
    const pet = document.getElementById("pet").value.trim();

    const animal = document.getElementById("animal").value;
    const service = document.getElementById("service").value;

    const date = document.getElementById("date").value;
    const phone = document.getElementById("phone").value.trim();

    // Validação dos campos
    if (!tutor || !pet || !animal || !service || !date || !phone) {

        formMessage.textContent =
            "Preencha todos os campos!";

        formMessage.style.color = "#d9534f";

        return;

    }

    // Validação da data
    const dataSelecionada = new Date(date + "T00:00:00");

    const hoje = new Date();

    hoje.setHours(0, 0, 0, 0);

    if (dataSelecionada < hoje) {

        formMessage.textContent =
            "Escolha uma data válida para o atendimento.";

        formMessage.style.color = "#d9534f";

        return;

    }

    // Exibe os dados no console
    console.log("Solicitação de agendamento:", {

        tutor,
        pet,
        animal,
        service,
        date,
        phone

    });

    formMessage.textContent =
        `Solicitação recebida! Obrigado, ${tutor}. Entraremos em contato para confirmar o atendimento.`;

    formMessage.style.color = "#269b70";

    bookingForm.reset();

});


/* =================================
   DATA MÍNIMA
================================= */

const dateInput = document.getElementById("date");

const hoje = new Date();

const ano = hoje.getFullYear();

const mes = String(hoje.getMonth() + 1).padStart(2, "0");

const dia = String(hoje.getDate()).padStart(2, "0");

dateInput.min = `${ano}-${mes}-${dia}`;


/* =================================
   INICIALIZAÇÃO
================================= */

atualizarCarrinho();

console.log("PetVida carregada com sucesso!");
