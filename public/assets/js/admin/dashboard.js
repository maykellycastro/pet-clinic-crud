
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("sidebarOverlay");

menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    overlay.classList.toggle("show");
});

overlay.addEventListener("click", () => {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
});

const menuLinks = document.querySelectorAll(".sidebar .menu-link");

menuLinks.forEach(link => {
    link.addEventListener("click", () => {
        sidebar.classList.remove("open");
        overlay.classList.remove("show");
    });
});

const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent = footer.textContent.replace("2026", new Date().getFullYear());
}
