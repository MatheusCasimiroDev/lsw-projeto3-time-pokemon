function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = tipo;
}

function criarBotao(texto, acao, classe) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = texto;
  botao.dataset.acao = acao;
  botao.className = classe;
  return botao;
}

function criarCard(item) {
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.id = item.id;
  card.dataset.categoria = item.tipo;
  card.classList.toggle("card--marcado", item.favorito);

  const titulo = document.createElement("h3");
  titulo.textContent = item.nome;

  const apelido = document.createElement("p");
  apelido.textContent = `Apelido: ${item.apelido}`;

  const info = document.createElement("p");
  info.textContent = `Tipo: ${item.tipo} | Nível: ${item.nivel}`;

  const botoes = document.createElement("div");
  const textoFavorito = item.favorito ? "Desfavoritar" : "Favoritar";
  botoes.append(
    criarBotao(textoFavorito, "alternar", "btn-alternar"),
    criarBotao("Remover", "remover", "btn-remover")
  );

  card.append(titulo, apelido, info, botoes);
  return card;
}

function renderizar(dados) {
  lista.replaceChildren();
  dados.forEach(item => {
    lista.append(criarCard(item));
  });
}

function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = tipo;
}

function criarBotao(texto, acao, classe) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = texto;
  botao.dataset.acao = acao;
  botao.className = classe;
  return botao;
}

function criarCard(item) {
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.id = item.id;
  card.dataset.categoria = item.tipo;
  card.classList.toggle("card--marcado", item.favorito);

  const titulo = document.createElement("h3");
  titulo.textContent = item.nome;

  const apelido = document.createElement("p");
  apelido.textContent = `Apelido: ${item.apelido}`;

  const info = document.createElement("p");
  info.textContent = `Tipo: ${item.tipo} | Nível: ${item.nivel}`;

  const botoes = document.createElement("div");
  const textoFavorito = item.favorito ? "Desfavoritar" : "Favoritar";
  botoes.append(
    criarBotao(textoFavorito, "alternar", "btn-alternar"),
    criarBotao("Remover", "remover", "btn-remover")
  );

  card.append(titulo, apelido, info, botoes);
  return card;
}

function renderizar(dados) {
  lista.replaceChildren();
  dados.forEach(item => {
    lista.append(criarCard(item));
  });
  aplicarFiltros();
}