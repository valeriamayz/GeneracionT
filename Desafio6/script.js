// Ejercicio 1
function evaluarNota() {
  const nota = parseFloat(document.getElementById("nota").value);
  let mensaje = "";

  if (nota >= 0 && nota < 2) mensaje = "Muy mal";
  else if (nota >= 2 && nota < 5) mensaje = "Mal";
  else if (nota >= 5 && nota < 6) mensaje = "Tan cerca pero tan lejos";
  else if (nota >= 6 && nota < 8) mensaje = "Bien!";
  else if (nota >= 8 && nota <= 10) mensaje = "Muy bien!!";
  else mensaje = "Nota inválida";

  document.getElementById("resultado1").innerText = mensaje;
}

// Ejercicio 2
function biggest() {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);
  const palabra = document.getElementById("palabra").value;
  let resultado;

  if (n1 > n2) resultado = n1;
  else if (n2 > n1) resultado = n2;
  else resultado = palabra.charAt(0) + palabra.charAt(palabra.length - 1);

  document.getElementById("resultado2").innerText = resultado;
}

// Ejercicio 3
function frootLoop() {
  let frutasYVerduras = [
    {fruta:"banana"},{verdura:"apio"},{fruta:"manzana"},
    {fruta:"frutilla"},{verdura:"zanahoria"},{fruta:"kiwi"},
    {fruta:"sandia"},{fruta:"melon"},{verdura:"repollo"},{fruta:"mango"}
  ];

  let frutas = frutasYVerduras
    .filter(item => item.fruta)
    .map(item => item.fruta);

  document.getElementById("resultado3").innerText = JSON.stringify({frutas});
}

// Ejercicio 4
function consultarGaseosa() {
  let unidades = [1, 2, 3, 4];
  let gaseosas = ["cocacola", "sprite", "fanta", "seven up"];

  let gaseosasEnStock = {};
  for (let i = 0; i < gaseosas.length; i++) {
    gaseosasEnStock[gaseosas[i]] = unidades[i];
  }

  const pedido = document.getElementById("gaseosa").value.toLowerCase();
  let resultado = gaseosasEnStock[pedido] ? 
    `Sí, tenemos ${gaseosasEnStock[pedido]} unidades de ${pedido}` : 
    "No está en stock";

  document.getElementById("resultado4").innerText = resultado;
}

// Ejercicio 5
function calcularNacimiento() {
  let personas = [
    {nombre: "Juan", edad: 19},
    {nombre: "Mario", edad: 22}
  ];

  let anioActual = new Date().getFullYear();
  personas = personas.map(p => ({
    ...p,
    nacimiento: anioActual - p.edad
  }));

  document.getElementById("resultado5").innerText = JSON.stringify(personas);
}
