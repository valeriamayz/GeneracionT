function calcular(event) {
  event.preventDefault();
  let edad = parseInt(document.getElementById("edad").value);
  let aportes = parseInt(document.getElementById("aportes").value);
  let resultado = document.getElementById("resultado");

  if (edad >= 60 && aportes >= 30) {
    resultado.textContent = "Sí, puedes jubilarte";
  } else {
    resultado.textContent = "No puedes jubilarte todavía ";
  }
}
