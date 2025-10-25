function fizzBuzz2(event) {
  event.preventDefault();

  let palabra1 = document.getElementById("palabra1").value;
  let palabra2 = document.getElementById("palabra2").value;
  let fizzNum = parseInt(document.getElementById("fizzNum").value);
  let buzzNum = parseInt(document.getElementById("buzzNum").value);
  let limite = parseInt(document.getElementById("limite").value);
  let resultado = [];

  for (let i = 1; i <= limite; i++) {
    if (i % fizzNum === 0 && i % buzzNum === 0) {
      resultado.push(palabra1 + palabra2);
    } else if (i % fizzNum === 0) {
      resultado.push(palabra1);
    } else if (i % buzzNum === 0) {
      resultado.push(palabra2);
    } else {
      resultado.push(i);
    }
  }

  document.getElementById("resultado").textContent = resultado.join(", ");
}
