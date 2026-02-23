// Main game initialization and loop
import { createInitialState, step, resetGame, togglePause } from './game.js';
import { draw } from './renderer.js';
import { handleKey, updateStatus, updateScore } from './input.js';
import { TICK_MS, CANVAS_WIDTH, CANVAS_HEIGHT } from './config.js';

const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const statusEl = document.getElementById("status");
const restartBtn = document.getElementById("restart");
const pauseBtn = document.getElementById("pause");

let state = createInitialState();
let lastTick = 0;

/**
 * Main game loop
 * @param {number} timestamp - Current timestamp from requestAnimationFrame
 */
function loop(timestamp) {
  if (timestamp - lastTick >= TICK_MS) {
    state = step(state);
    lastTick = timestamp;
  }
  draw(ctx, state, CANVAS_WIDTH, CANVAS_HEIGHT);
  window.requestAnimationFrame(loop);
}

/**
 * Initializes the game
 */
function init() {
  // Set up event listeners
  restartBtn.addEventListener("click", () => {
    state = resetGame();
    updateScore(scoreEl, 0);
    updateStatus(statusEl, state);
  });

  pauseBtn.addEventListener("click", () => {
    state = togglePause(state);
    updateStatus(statusEl, state);
  });

  window.addEventListener("keydown", (event) => {
    const newState = handleKey(event, state);
    if (newState !== state) {
      state = newState;
      updateStatus(statusEl, state);
      updateScore(scoreEl, state.score);
    }
  });

  // Set up on-screen controls
  document.querySelectorAll("[data-dir]").forEach((button) => {
    button.addEventListener("click", () => {
      const dir = button.getAttribute("data-dir");
      const gameModule = { setDirection: null, startGame: null };
      import('./game.js').then(module => {
        let newState = module.setDirection(state, dir);
        if (!newState.running && !newState.gameOver) {
          newState = module.startGame(newState);
        }
        state = newState;
        updateStatus(statusEl, state);
      });
    });
  });

  // Initialize display
  state = resetGame();
  updateScore(scoreEl, 0);
  updateStatus(statusEl, state);

  // Start game loop
  window.requestAnimationFrame(loop);
}

// Start the game when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
