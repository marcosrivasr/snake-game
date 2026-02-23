// Input handling
import { setDirection, startGame, togglePause, resetGame } from './game.js';

/**
 * Gets the status message based on game state
 * @param {Object} state - Current game state
 * @returns {string} Status message
 */
export function getStatusMessage(state) {
  if (state.gameOver) return "Game Over - Press R to Restart";
  if (state.paused) return "Paused";
  if (state.running) return "Running";
  return "Press Space to Start";
}

/**
 * Updates the status display element
 * @param {HTMLElement} element - Status element to update
 * @param {Object} state - Current game state
 */
export function updateStatus(element, state) {
  element.textContent = getStatusMessage(state);
}

/**
 * Updates the score display element
 * @param {HTMLElement} element - Score element to update
 * @param {number} score - Current score
 */
export function updateScore(element, score) {
  element.textContent = String(score);
}

/**
 * Handles keyboard input
 * @param {KeyboardEvent} event - Keyboard event
 * @param {Object} state - Current game state
 * @returns {Object} Updated state
 */
export function handleKey(event, state) {
  const key = event.key.toLowerCase();
  
  if (key === " " || key === "spacebar") {
    event.preventDefault();
    if (!state.running) {
      return startGame(state);
    } else {
      return togglePause(state);
    }
  }

  if (key === "r") {
    return resetGame();
  }

  let newState = state;
  
  if (key === "arrowup" || key === "w") {
    newState = setDirection(state, "up");
  }
  if (key === "arrowdown" || key === "s") {
    newState = setDirection(state, "down");
  }
  if (key === "arrowleft" || key === "a") {
    newState = setDirection(state, "left");
  }
  if (key === "arrowright" || key === "d") {
    newState = setDirection(state, "right");
  }

  if (!state.running && !state.gameOver && newState !== state) {
    return startGame(newState);
  }

  return newState;
}

/**
 * Sets up on-screen control buttons
 * @param {Object} state - Current game state
 * @param {Function} updateStateFn - Function to update state
 * @returns {Function} Cleanup function
 */
export function setupOnScreenControls(state, updateStateFn) {
  const handlers = [];
  
  document.querySelectorAll("[data-dir]").forEach((button) => {
    const handler = () => {
      const dir = button.getAttribute("data-dir");
      let newState = setDirection(state, dir);
      if (!newState.running && !newState.gameOver) {
        newState = startGame(newState);
      }
      updateStateFn(newState);
    };
    
    button.addEventListener("click", handler);
    handlers.push({ element: button, handler });
  });
  
  return () => {
    handlers.forEach(({ element, handler }) => {
      element.removeEventListener("click", handler);
    });
  };
}
