let numeroAtual = "";
let numeroAnterior = "";
let operador = "";

function addNumero(num) {
  numeroAtual += num;
  atualizarDisplay();
  console.log(numeroAtual);
}

function setOperador(op) {
  if (numeroAtual === "") return;

  numeroAnterior = numeroAtual;
  numeroAtual = "";
  operador = op;
}

function calcular() {
  if (numeroAnterior === "" || numeroAtual === "") return;

  let resultado;

  if (operador === "+") {
    resultado = Number(numeroAnterior) + Number(numeroAtual);
  }

  if (operador === "-") {
    resultado = Number(numeroAnterior) - Number(numeroAtual);
  }

  numeroAtual = resultado.toString();
  numeroAnterior = "";
  operador = "";

  atualizarDisplay();
}

function limpar() {
  numeroAtual = "";
  numeroAnterior = "";
  operador = "";
  atualizarDisplay();
}

function atualizarDisplay() {
  document.getElementById("display").value = numeroAtual;
}

