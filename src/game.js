// Core game logic
import { GRID_SIZE, DIRECTIONS } from './config.js';

/**
 * Spawns food at a random position not occupied by the snake
 * @param {Array} snake - Array of snake segments with x, y coordinates
 * @returns {Object} Food position with x, y coordinates
 */
export function spawnFood(snake) {
  const occupied = new Set(snake.map((p) => `${p.x},${p.y}`));
  let position;
  do {
    position = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (occupied.has(`${position.x},${position.y}`));
  return position;
}

/**
 * Creates the initial game state
 * @returns {Object} Initial game state
 */
export function createInitialState() {
  const initialSnake = [
    { x: 9, y: 10 },
    { x: 8, y: 10 },
    { x: 7, y: 10 },
  ];
  
  return {
    snake: initialSnake,
    direction: "right",
    nextDirection: "right",
    food: spawnFood(initialSnake),
    score: 0,
    running: false,
    gameOver: false,
    paused: false,
  };
}

/**
 * Checks if two directions are opposite
 * @param {Object} dirA - First direction vector
 * @param {Object} dirB - Second direction vector
 * @returns {boolean} True if directions are opposite
 */
export function isOpposite(dirA, dirB) {
  if (!dirA || !dirB) return false;
  return dirA.x + dirB.x === 0 && dirA.y + dirB.y === 0;
}

/**
 * Validates and sets the next direction
 * @param {Object} state - Current game state
 * @param {string} dirName - Direction name (up, down, left, right)
 * @returns {Object} Updated state
 */
export function setDirection(state, dirName) {
  const next = DIRECTIONS[dirName];
  const current = DIRECTIONS[state.direction];
  if (!next || isOpposite(next, current)) return state;
  
  return {
    ...state,
    nextDirection: dirName,
  };
}

/**
 * Checks if the snake hits a wall
 * @param {Object} position - Position to check with x, y coordinates
 * @returns {boolean} True if position is out of bounds
 */
export function hitWall(position) {
  return (
    position.x < 0 ||
    position.x >= GRID_SIZE ||
    position.y < 0 ||
    position.y >= GRID_SIZE
  );
}

/**
 * Checks if the snake hits itself
 * @param {Array} snake - Array of snake segments
 * @param {Object} position - Position to check with x, y coordinates
 * @returns {boolean} True if position collides with snake
 */
export function hitSelf(snake, position) {
  return snake.some(
    (segment) => segment.x === position.x && segment.y === position.y
  );
}

/**
 * Checks if the snake ate the food
 * @param {Object} head - Snake head position
 * @param {Object} food - Food position
 * @returns {boolean} True if head position matches food position
 */
export function ateFood(head, food) {
  return head.x === food.x && head.y === food.y;
}

/**
 * Advances the game state by one step
 * @param {Object} state - Current game state
 * @returns {Object} Updated game state
 */
export function step(state) {
  if (!state.running || state.paused || state.gameOver) return state;

  const direction = state.nextDirection;
  const dir = DIRECTIONS[direction];
  const head = state.snake[0];
  const nextHead = { x: head.x + dir.x, y: head.y + dir.y };

  if (hitWall(nextHead) || hitSelf(state.snake, nextHead)) {
    return {
      ...state,
      gameOver: true,
      running: false,
    };
  }

  const newSnake = [nextHead, ...state.snake];
  let newScore = state.score;
  let newFood = state.food;

  if (ateFood(nextHead, state.food)) {
    newScore += 1;
    newFood = spawnFood(newSnake);
  } else {
    newSnake.pop();
  }

  return {
    ...state,
    snake: newSnake,
    direction: direction,
    score: newScore,
    food: newFood,
  };
}

/**
 * Resets game state to initial values
 * @returns {Object} Fresh initial state
 */
export function resetGame() {
  return createInitialState();
}

/**
 * Toggles pause state
 * @param {Object} state - Current game state
 * @returns {Object} Updated state
 */
export function togglePause(state) {
  if (!state.running) return state;
  return {
    ...state,
    paused: !state.paused,
  };
}

/**
 * Starts the game
 * @param {Object} state - Current game state
 * @returns {Object} Updated state
 */
export function startGame(state) {
  if (state.gameOver) return state;
  return {
    ...state,
    running: true,
    paused: false,
  };
}
