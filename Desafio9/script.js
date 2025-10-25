// Palabras del juego
const words = [
  'californication',
 'plataforma5',
 'black',
 'summer',
 'flea',
 'aeroplane',
 'peppers',
 'unlimited',
 'arcadium',
 'love',
 'getaway',
 'stadium',
 'quixoticelixer',
 'quarter',
 'snow',
 'dylan',
 'zephyr',
 'funky',
 'chili'

];

// Referencias al DOM
const wordEl = document.getElementById('randomWord');
const inputEl = document.getElementById('text');
const timeEl = document.getElementById('timeSpan');
const scoreEl = document.getElementById('score');
const endgameEl = document.getElementById('end-game-container');
const mainEl = document.querySelector('.main');

// Variables globales
let randomWord;
let score = 0;
let time = 10;

// Iniciar juego
function startGame() {
  addToDOM();
  inputEl.focus();
  const timeInterval = setInterval(updateTime, 1000);

  function updateTime() {
    time--;
    timeEl.innerHTML = `${time}s`;
    if (time === 0) {
      clearInterval(timeInterval);
      gameOver();
    }
  }
}

// Obtener palabra aleatoria
function randomWords() {
  return words[Math.floor(Math.random() * words.length)];
}

// Mostrar palabra en pantalla
function addToDOM() {
  randomWord = randomWords();
  wordEl.innerHTML = randomWord;
}

// Actualizar puntaje
function updateScore() {
  score++;
  scoreEl.innerHTML = score;
}

// Terminar juego
function gameOver() {
  mainEl.style.display = 'none';
  endgameEl.innerHTML = `
    <h1>¡Tiempo terminado!</h1>
    <p>Tu puntaje final es: ${score}</p>
    <button onclick="location.reload()">Jugar de nuevo</button>
  `;
}

// Evento input
inputEl.addEventListener('input', (e) => {
  const palabraIngresada = e.target.value;
  if (palabraIngresada === randomWord) {
    updateScore();
    addToDOM();
    e.target.value = '';
    time += 3; // suma segundos extra
    timeEl.innerHTML = `${time}s`;
  }
});

// Ejecutar
startGame();
