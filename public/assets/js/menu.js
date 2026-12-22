/* =================================
   MENU LATERAL NO CELULAR
================================= */

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("sidebarOverlay");

function alternarMenu(aberto) {
    sidebar.classList.toggle("open", aberto);
    overlay.classList.toggle("show", aberto);
    menuToggle.setAttribute("aria-expanded", aberto);
}

menuToggle.addEventListener("click", () => {
    alternarMenu(!sidebar.classList.contains("open"));
});

overlay.addEventListener("click", () => alternarMenu(false));

document.addEventListener("keydown", event => {
    if (event.key === "Escape") alternarMenu(false);
});

document.querySelectorAll(".sidebar .menu-link").forEach(link => {
    link.addEventListener("click", () => alternarMenu(false));
});
