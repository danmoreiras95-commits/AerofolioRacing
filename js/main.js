const WHATSAPP = "5511999999999";

// Menu do celular: abre e fecha ao clicar no botão
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav");

toggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

// Links com data-whatsapp apontam para o WhatsApp
document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = `https://wa.me/${WHATSAPP}`;
  link.target = "_blank";
  link.rel = "noopener";
});

// Destaca no menu a página em que você está
const paginaAtual = (location.pathname.split("/").pop() || "index").replace(".html", "");
document.querySelectorAll(".nav a").forEach((link) => {
  if (link.getAttribute("href").replace(".html", "") === paginaAtual) {
    link.classList.add("ativo");
  }
});