let valorActual = "";
let valorAnterior = "";
let operacion = null;

const input = document.getElementById("inputID");

function actualizarDisplay() {
  input.value = valorActual;
}

function add(num) {
  valorActual += num;
  actualizarDisplay();
}

function operacionFunction(op) {
  if (valorActual === "") return;
  valorAnterior = valorActual;
  valorActual = "";
  operacion = op;
}

function igual() {
  if (valorActual === "" || valorAnterior === "" || operacion === null) return;
  const num1 = parseFloat(valorAnterior);
  const num2 = parseFloat(valorActual);
  let resultado;

  switch (operacion) {
    case "+":
      resultado = num1 + num2;
      break;
    case "-":
      resultado = num1 - num2;
      break;
    case "*":
      resultado = num1 * num2;
      break;
    case "/":
      resultado = num1 / num2;
      break;
  }
  valorActual = resultado.toString();
  actualizarDisplay();
  valorAnterior = "";
  operacion = null;
}

function cleanInput() {
  valorActual = "";
  valorAnterior = "";
  operacion = null;
  actualizarDisplay();
}

function inverso() {
  if (valorActual === "") return;
  valorActual = (parseFloat(valorActual) * -1).toString();
  actualizarDisplay();
}
function porciento() {
  if (valorActual === "") return;
  valorActual = (parseFloat(valorActual) / 100).toString();
  actualizarDisplay();
}
function cuadrado() {
  if (valorActual === "") return;
  valorActual = (parseFloat(valorActual) ** 2).toString();
  actualizarDisplay();
}
function cubo() {
  if (valorActual === "") return;
  valorActual = (parseFloat(valorActual) ** 3).toString();
  actualizarDisplay();
}
function raiz() {
  if (valorActual === "") return;
  valorActual = Math.sqrt(parseFloat(valorActual)).toString();
  actualizarDisplay();
}
function pi() {
  valorActual = Math.PI.toString();
  actualizarDisplay();
}
function sin() {
  if (valorActual === "") return;
  valorActual = Math.sin(parseFloat(valorActual)).toString();
  actualizarDisplay();
}

function cos() {
  if (valorActual === "") return;
  valorActual = Math.cos(parseFloat(valorActual)).toString();
  actualizarDisplay();
}

function tan() {
  if (valorActual === "") return;
  valorActual = Math.tan(parseFloat(valorActual)).toString();
  actualizarDisplay();
}

function log() {
  if (valorActual === "") return;
  valorActual = Math.log10(parseFloat(valorActual)).toString();
  actualizarDisplay();
}

function ln() {
  if (valorActual === "") return;
  valorActual = Math.log(parseFloat(valorActual)).toString();
  actualizarDisplay();
}

function exp() {
  if (valorActual === "") return;
  valorActual = Math.exp(parseFloat(valorActual)).toString();
  actualizarDisplay();
}

function factorial() {
  if (valorActual === "") return;
  let n = parseInt(valorActual);
  let f = 1;
  for (let i = 1; i <= n; i++) f *= i;
  valorActual = f.toString();
  actualizarDisplay();
}
