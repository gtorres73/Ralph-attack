const state = {
  view: {
    squares: document.querySelectorAll(".square"),
    enemy: document.querySelector(".enemy"),
    timeLeft: document.querySelector("#time-left"),
    score: document.querySelector("#score"),
    restartButton: document.querySelector(".restart-button"),
  },
  values: {
    timerId: null,
    gameVelocity: 1000, // Valor padrão, será alterado pela dificuldade
    hitPosition: null,
    result: 0,
    currentTime: 60,
  },
};

// --- FUNÇÕES DE ÁUDIO ---

function playSound(audioName) {
  // Tornamos a função mais genérica para tocar qualquer som
  let audio = new Audio(`src/audios/${audioName}.m4a`);
  audio.volume = 0.1;
  audio.play();
}

// --- LÓGICA DO JOGO ---

function countDown() {
  state.values.currentTime--;
  state.view.timeLeft.textContent = state.values.currentTime;

  if (state.values.currentTime <= 0) {
    // Para todos os intervalos de tempo
    clearInterval(state.values.countDownTimerId);
    clearInterval(state.values.timerId);

    playSound("gameover"); 

    alert("GAME OVER! Seu placar final foi: " + state.values.result);
  }
}

function randomSquare() {
  state.view.squares.forEach((square) => {
    square.classList.remove("enemy");
  });

  let randomNumber = Math.floor(Math.random() * 9);
  let randomSquare = state.view.squares[randomNumber];
  randomSquare.classList.add("enemy");
  state.values.hitPosition = randomSquare.id;
}

function moveEnemy() {
  state.values.timerId = setInterval(randomSquare, state.values.gameVelocity);
}

function addListenerHitBox() {
  state.view.squares.forEach((square) => {
    square.addEventListener("mousedown", () => {
      if (square.id === state.values.hitPosition) {
        state.values.result++;
        state.view.score.textContent = state.values.result;
        state.values.hitPosition = null;
        playSound("hit"); // Toca o som de acerto
      }
    });
  });
}

// --- FUNÇÃO DE INICIALIZAÇÃO ---

function init() {
  // <--- MUDANÇA 2: Seleção de Dificuldade ---
  let difficulty = prompt("Escolha a dificuldade: 'normal' ou 'dificil'");

  if (difficulty === "dificil") {
    state.values.gameVelocity = 500;
  } else {
    // Se não for 'dificil' ou se o usuário cancelar, a velocidade será normal
    state.values.gameVelocity = 1000;
  }
  // -------------------------------------------

  moveEnemy();
  addListenerHitBox();

  state.values.countDownTimerId = setInterval(countDown, 1000);
}

// Inicia o jogo
init();

// --- BOTÃO DE REINICIAR ---
state.view.restartButton.addEventListener('click', () => {
 location.reload(); 
});