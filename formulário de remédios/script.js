window.onload = function () {
  let tabelaSalva = localStorage.getItem("tabela");

  if (tabelaSalva != null) {
    document.getElementById("TabelaRemedios").innerHTML = tabelaSalva;
  }
};

function salvarTabela() {
  let tabela = document.getElementById("TabelaRemedios");
  localStorage.setItem("tabela", tabela.innerHTML);
}

{
  const formulario = document.getElementById("formRemedio");
  const btnEditar = document.getElementById("btnEditar");
  const btnExcluir = document.getElementById("btnExcluir");
}

const formulario = document.getElementById("formRemedio");
formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  let id = document.getElementById("id").value;
  let nome = document.getElementById("nome").value;
  let categoria = document.getElementById("categoria").value;
  let preco = document.getElementById("preco").value;
  let estoque = document.getElementById("estoque").value;

  if (
    id == "" ||
    nome == "" ||
    categoria == "" ||
    preco == "" ||
    estoque == ""
  ) {
    alert("Preencha todos os campos!");
    return;
  }

  let tabela = document
    .getElementById("TabelaRemedios")
    .getElementsByTagName("tbody")[0];

  let novaLinha = tabela.insertRow();

  novaLinha.insertCell(0).innerHTML = id;
  novaLinha.insertCell(1).innerHTML = nome;
  novaLinha.insertCell(2).innerHTML = categoria;
  novaLinha.insertCell(3).innerHTML = "R$ " + Number(preco).toFixed(2);
  novaLinha.insertCell(4).innerHTML = estoque;
  salvarTabela();
  alert("Remédio editado com sucesso!");
  formulario.reset();

  return;
});

btnEditar.addEventListener("click", function () {
  let id = document.getElementById("id").value;
  let nome = document.getElementById("nome").value;
  let categoria = document.getElementById("categoria").value;
  let preco = document.getElementById("preco").value;
  let estoque = document.getElementById("estoque").value;
  let tabela = document.getElementById("TabelaRemedios");
  let linhas = tabela.getElementsByTagName("tr");

  for (let i = 1; i < linhas.length; i++) {
    if (Number(linhas[i].cells[0].innerHTML.trim()) == Number(id)) {
      linhas[i].cells[1].innerHTML = nome;
      linhas[i].cells[2].innerHTML = categoria;
      linhas[i].cells[3].innerHTML = "R$ " + Number(preco).toFixed(2);
      linhas[i].cells[4].innerHTML = estoque;

      salvarTabela();

      alert("Remédio editado com sucesso!");

      formulario.reset();

      return;
    }
  }

  alert("ID não encontrado!");
});

const btnExcluir = document.getElementById("btnExcluir");
btnExcluir.addEventListener("click", function () {
  let id = document.getElementById("id").value;

  let tabela = document.getElementById("TabelaRemedios");
  let linhas = tabela.getElementsByTagName("tr");

  for (let i = 1; i < linhas.length; i++) {
    if (Number(linhas[i].cells[0].innerHTML.trim()) == Number(id)) {
      tabela.deleteRow(i);
      salvarTabela();

      alert("Remédio excluído com sucesso!");

      formulario.reset();

      return;
    }
  }

  alert("ID não encontrado!");
});
