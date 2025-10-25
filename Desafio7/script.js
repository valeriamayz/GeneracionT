const tracker = document.querySelector(".tracker");
let mousePresionado = false;

// Detectar cuando se presiona o suelta el botón
document.addEventListener("mousedown", () => mousePresionado = true);
document.addEventListener("mouseup", () => mousePresionado = false);

// Mover el gif cuando el mouse se mueve y está presionado
document.addEventListener("mousemove", (e) => {
  if (mousePresionado) {
    tracker.style.top = e.clientY + "px";
    tracker.style.left = e.clientX + "px";
  }
});
