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

function gravarCookie(nome, valor, dias) {
  const validade = new Date(Date.now() + dias * 24 * 60 * 60 * 1000).toUTCString();
  document.cookie = `${nome}=${encodeURIComponent(valor)}; expires=${validade}; path=/`;
}

function lerCookie(nome) {
  const partes = document.cookie.split("; ");

  for (const parte of partes) {
    const [chave, valor] = parte.split("=");
    if (chave === nome) {
      return decodeURIComponent(valor);
    }
  }

  return null;
}