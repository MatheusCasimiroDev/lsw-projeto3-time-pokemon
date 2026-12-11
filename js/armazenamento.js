function salvarItens(itens) {
  try {
    localStorage.setItem("itens", JSON.stringify(itens));
  } catch (erro) {
    mostrarMensagem("Não foi possível salvar os dados.", "erro");
  }
}

function carregarItens() {
  try {
    const texto = localStorage.getItem("itens");
    if (texto) {
      return JSON.parse(texto);
    }
    return null;
  } catch (erro) {
    return null;
  }
}