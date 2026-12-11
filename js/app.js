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

  renderizar(itens);
  formulario.reset();
  mostrarMensagem(`${nome} foi cadastrado com sucesso!`, "sucesso");
});