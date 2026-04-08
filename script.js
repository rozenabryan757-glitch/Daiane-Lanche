let carrinho = [];
let total = 0;

function addItem(nome, preco) {
  carrinho.push(nome);
  total += preco;

  document.getElementById("qtd").innerText = carrinho.length;
  atualizar();
}

function atualizar() {
  let lista = document.getElementById("lista");
  lista.innerHTML = "";

  carrinho.forEach(item => {
    let li = document.createElement("li");
    li.textContent = item;
    lista.appendChild(li);
  });

  document.getElementById("total").innerText = "Total: R$ " + total;
}

function abrirCarrinho() {
  let carrinhoDiv = document.getElementById("carrinho");
  carrinhoDiv.style.display = carrinhoDiv.style.display === "block" ? "none" : "block";
}

function finalizar() {
  let nome = document.getElementById("nome").value;
  let endereco = document.getElementById("endereco").value;

  let numero = "5521980862013";

  let mensagem = `*Pedido - Daiane Delivery*%0A${carrinho.join(", ")}%0A%0ATotal: R$ ${total}%0A%0ANome: ${nome}%0AEndereço: ${endereco}`;

  window.open(`https://wa.me/${numero}?text=${mensagem}`);
}