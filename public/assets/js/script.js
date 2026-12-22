/* =================================
   FILTRO DE PRODUTOS
================================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product-card");

function filtrarProdutos(categoria) {

    filterButtons.forEach(button => {
        button.classList.toggle("active", button.dataset.filter === categoria);
    });

    products.forEach(product => {
        product.hidden =
            categoria !== "todos" && product.dataset.category !== categoria;
    });

}

filterButtons.forEach(button => {
    button.addEventListener("click", () => filtrarProdutos(button.dataset.filter));
});

// Os cartões "O que seu pet precisa?" já abrem a loja filtrada
document.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", () => filtrarProdutos(card.dataset.category));
});


/* =================================
   FOTO QUE NÃO CARREGOU
   Tira a imagem quebrada e deixa o ícone que está atrás dela.
================================= */

document.querySelectorAll(".product-image img").forEach(img => {

    const falhou = img.complete && img.naturalWidth === 0;

    if (falhou) img.remove();

    img.addEventListener("error", () => img.remove());

});


/* =================================
   CARRINHO
   Fica guardado no navegador (localStorage) até o pedido ser enviado.
================================= */

const moeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

const cartModal = document.getElementById("cartModal");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const cartData = document.getElementById("cartData");
const checkoutButton = document.getElementById("checkoutButton");
const cartItemTemplate = document.getElementById("cartItemTemplate");

let carrinho = JSON.parse(localStorage.getItem("petvida-carrinho")) ?? [];

function atualizarCarrinho(mensagemVazio = "Seu carrinho está vazio.") {

    localStorage.setItem("petvida-carrinho", JSON.stringify(carrinho));

    cartItems.replaceChildren(...carrinho.map(produto => {

        const item = cartItemTemplate.content.cloneNode(true);

        item.firstElementChild.dataset.id = produto.id;
        item.querySelector("h4").textContent = produto.nome;
        item.querySelector("p").textContent = moeda.format(produto.preco);
        item.querySelector("span").textContent = produto.quantidade;

        return item;

    }));

    if (carrinho.length === 0) {

        const vazio = document.createElement("p");

        vazio.className = "empty-cart";
        vazio.textContent = mensagemVazio;
        cartItems.append(vazio);

    }

    const quantidadeTotal = carrinho.reduce((soma, produto) => soma + produto.quantidade, 0);
    const total = carrinho.reduce((soma, produto) => soma + produto.preco * produto.quantidade, 0);

    cartCount.textContent = quantidadeTotal;
    cartCount.hidden = quantidadeTotal === 0;
    cartTotal.textContent = moeda.format(total);
    checkoutButton.disabled = carrinho.length === 0;

    // O que vai para o servidor: só o id e a quantidade
    cartData.value = JSON.stringify(
        carrinho.map(({ id, quantidade }) => ({ id, quantidade }))
    );

}

function esvaziarCarrinho(mensagem) {
    carrinho = [];
    atualizarCarrinho(mensagem);
}


// Abrir e fechar (a tecla ESC já funciona sozinha no <dialog>)
document.getElementById("cartButton").addEventListener("click", () => {
    cartModal.showModal();
});

document.getElementById("closeCart").addEventListener("click", () => {
    cartModal.close();
});

cartModal.addEventListener("mousedown", event => {
    if (event.target === cartModal) cartModal.close();
});


// Adicionar produtos
document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", () => {

        const { id, name, price } = button.dataset;
        const produtoExistente = carrinho.find(produto => produto.id === id);

        if (produtoExistente) {
            produtoExistente.quantidade++;
        } else {
            carrinho.push({ id, nome: name, preco: Number(price), quantidade: 1 });
        }

        atualizarCarrinho();

        // Pequeno feedback visual
        const icone = button.querySelector("i");

        icone.className = "fa-solid fa-check";

        setTimeout(() => {
            icone.className = "fa-solid fa-plus";
        }, 700);

    });

});


// Alterar quantidade e remover
cartItems.addEventListener("click", event => {

    const button = event.target.closest("button");

    if (!button) return;

    const { id } = button.closest(".cart-item").dataset;
    const produto = carrinho.find(item => item.id === id);

    if (button.dataset.acao === "aumentar") produto.quantidade++;
    if (button.dataset.acao === "diminuir") produto.quantidade--;
    if (button.dataset.acao === "remover") produto.quantidade = 0;

    carrinho = carrinho.filter(item => item.quantidade > 0);

    atualizarCarrinho();

});


atualizarCarrinho();
