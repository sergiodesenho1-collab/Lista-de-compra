let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

function salvarProdutos() {
  localStorage.setItem("produtos", JSON.stringify(produtos));
}

function adicionarProduto() {
  const input = document.getElementById("produto");

  const nome = input.value.trim();

  if (nome == "") {
    alert("Digite um produto.");
    return;
  }

  produtos.push({
    nome: nome,
    comprado: false,
  });

  salvarProdutos();

  exibirProdutos();

  input.value = "";

  input.focus();
}

function exibirProdutos(listaProdutos = produtos) {
  const lista = document.getElementById("lista");

  lista.innerHTML = "";

  listaProdutos.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));

  listaProdutos.forEach((produto, indice) => {
    const li = document.createElement("li");

    if (produto.comprado) {
      li.classList.add("comprado");
    }

    const span = document.createElement("span");

    span.textContent = produto.nome;

    const botoes = document.createElement("div");

    botoes.classList.add("acoes");

    //Comprar

    const btnCheck = document.createElement("button");

    btnCheck.innerHTML = produto.comprado ? "↩️" : "✅";

    btnCheck.onclick = function () {
      produto.comprado = !produto.comprado;

      salvarProdutos();

      exibirProdutos();
    };

    //Editar

    const btnEditar = document.createElement("button");

    btnEditar.innerHTML = "✏️";

    btnEditar.onclick = function () {
      const novoNome = prompt("Editar produto", produto.nome);

      if (novoNome != null && novoNome.trim() != "") {
        produto.nome = novoNome.trim();

        salvarProdutos();

        exibirProdutos();
      }
    };

    //Excluir

    const btnExcluir = document.createElement("button");

    btnExcluir.innerHTML = "🗑️";

    btnExcluir.classList.add("btn-excluir");

    btnExcluir.onclick = function () {
      if (confirm("Deseja excluir este produto?")) {
        produtos.splice(indice, 1);

        salvarProdutos();

        exibirProdutos();
      }
    };

    botoes.appendChild(btnCheck);
    botoes.appendChild(btnEditar);
    botoes.appendChild(btnExcluir);

    li.appendChild(span);
    li.appendChild(botoes);

    lista.appendChild(li);
  });
}

function pesquisarProdutos() {
  const texto = document.getElementById("pesquisa").value.toLowerCase();

  const filtrados = produtos.filter((produto) =>
    produto.nome.toLowerCase().includes(texto),
  );

  exibirProdutos(filtrados);
}

function limparLista() {
  if (confirm("Deseja apagar toda a lista?")) {
    produtos = [];

    salvarProdutos();

    exibirProdutos();
  }
}

document.getElementById("produto").addEventListener("keypress", function (e) {
  if (e.key == "Enter") {
    adicionarProduto();
  }
});

exibirProdutos();
