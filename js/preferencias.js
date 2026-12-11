function aplicarPreferencias() {
  const tema = localStorage.getItem("tema");
  document.body.classList.toggle("tema-escuro", tema === "escuro");

  campoBusca.value = sessionStorage.getItem("busca") || "";
  filtro.value = sessionStorage.getItem("filtro") || "todos";
}

btnTema.addEventListener("click", () => {
  const escuro = document.body.classList.toggle("tema-escuro");
  localStorage.setItem("tema", escuro ? "escuro" : "claro");
});

campoBusca.addEventListener("input", () => {
  sessionStorage.setItem("busca", campoBusca.value);
});

filtro.addEventListener("change", () => {
  sessionStorage.setItem("filtro", filtro.value);
});

function darBoasVindas() {
  const ultimaVisita = lerCookie("ultimaVisita");

  if (ultimaVisita) {
    const data = new Date(Number(ultimaVisita)).toLocaleDateString("pt-BR");
    mostrarMensagem(`Bem-vindo(a) de volta! Última visita: ${data}.`, "sucesso");
  } else {
    mostrarMensagem("Bem-vindo(a)! Esta é a sua primeira visita.", "sucesso");
  }

  gravarCookie("ultimaVisita", Date.now(), 30);
}