// Galeria: monta os cards e filtra por categoria.
const lista = document.querySelector("#lista-produtos");
const filtros = document.querySelector("#filtros");

// Categorias sem repetição: ["Todos", "GT", "Ducktail", ...]
const categorias = ["Todos", ...new Set(produtos.map((p) => p.categoria))];

// Recebe um produto e devolve o HTML do card
function criarCard(p) {
  const msg = encodeURIComponent(`Olá! Tenho interesse no ${p.nome}.`);
  return `
    <article class="card">
      <img src="${p.imagem}" alt="Aerofólio ${p.nome}" width="400" height="300">
      <div class="card__body">
        <span class="tag">${p.categoria}</span>
        <h3>${p.nome}</h3>
        <p>${p.descricao}</p>
        <a class="btn btn--primary" href="https://wa.me/${WHATSAPP}?text=${msg}" target="_blank" rel="noopener">Pedir orçamento</a>
      </div>
    </article>`;
}

// Mostra só os produtos da categoria escolhida
function mostrar(categoria) {
  const filtrados =
    categoria === "Todos" ? produtos : produtos.filter((p) => p.categoria === categoria);
  lista.innerHTML = filtrados.map(criarCard).join("");
}

// Cria os botões de filtro
filtros.innerHTML = categorias
  .map((c) => `<button class="filtro" data-categoria="${c}">${c}</button>`)
  .join("");

// Clique em um filtro
filtros.addEventListener("click", (evento) => {
  const botao = evento.target.closest(".filtro");
  if (!botao) return;

  filtros.querySelectorAll(".filtro").forEach((b) => b.classList.remove("ativo"));
  botao.classList.add("ativo");
  mostrar(botao.dataset.categoria);
});

// Estado inicial
filtros.firstElementChild.classList.add("ativo");
mostrar("Todos");
