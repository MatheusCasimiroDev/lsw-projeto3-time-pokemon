formulario.addEventListener("submit", event => {
  event.preventDefault();

  const nome = campoNome.value.trim();
  const tipo = campoTipo.value.trim();
  const apelido = campoApelido.value.trim();
  const nivel = Number(campoNivel.value);

  if (nome === "" || tipo === "" || apelido === "") {
    mostrarMensagem("Preencha o nome, o tipo e o apelido do Pokémon.", "erro");
    return;
  }

  
  if (nivel < 1 || nivel > 100) {
    mostrarMensagem("O nível deve ser entre 1 e 100.", "erro");
    return;
  }

  const novoPokemon = {
    id: Date.now(),
    nome: nome,
    tipo: tipo,
    nivel: nivel,
    apelido: apelido,
    favorito: false
  };

  itens.push(novoPokemon);
  salvarItens(itens);
  renderizar(itens);
  formulario.reset();
  mostrarMensagem(`${nome} foi cadastrado com sucesso!`, "sucesso");
});

function aplicarFiltros() {
  const termo = campoBusca.value.trim().toLowerCase();
  const categoria = filtro.value;
  const cards = lista.querySelectorAll(".card");
  let encontrados = 0;

  cards.forEach(card => {
    const titulo = card.querySelector("h3").textContent.toLowerCase();
    const mostrar =
      titulo.includes(termo) &&
      (categoria === "todos" || categoria === card.dataset.categoria);

    card.classList.toggle("oculto", !mostrar);

    if (mostrar) {
      encontrados++;
    }
  });

  contador.textContent =
    encontrados === 1
      ? "1 pokémon encontrado"
      : `${encontrados} pokémons encontrados`;
}

campoBusca.addEventListener("input", aplicarFiltros);
filtro.addEventListener("change", aplicarFiltros);

function iniciar() {
  aplicarPreferencias();
  itens = carregarItens() || ITENS_INICIAIS;
  renderizar(itens);
  darBoasVindas();
}

iniciar();