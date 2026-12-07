let faixaSelecionada = "todos";

function filtrarPorPreco(faixa, botao) {
  faixaSelecionada = faixa;

  const botoes = document.querySelectorAll(".btn-filtro");
  botoes.forEach((b) => b.classList.remove("ativo"));
  botao.classList.add("ativo");

  filtrarLista();
}

function filtrarLista() {
  const campo = document.getElementById("campoBusca");
  const termo = campo ? campo.value.toLowerCase().trim() : "";
  const cards = document.querySelectorAll("#containerCards .card-role");
  const aviso = document.getElementById("mensagemVazia");

  let totalVisivel = 0;

  cards.forEach((card) => {
    const preco = card.getAttribute("data-preco");
    const conteudo = (
      card.getAttribute("data-busca") +
      " " +
      card.innerText
    ).toLowerCase();

    const batePreco = faixaSelecionada === "todos" || preco === faixaSelecionada;
    const bateBusca = termo === "" || conteudo.includes(termo);

    if (batePreco && bateBusca) {
      card.style.display = "flex";
      totalVisivel++;
    } else {
      card.style.display = "none";
    }
  });

  if (aviso) {
    aviso.style.display = totalVisivel === 0 ? "block" : "none";
  }
}