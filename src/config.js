// Game constants and configuration
export const GRID_SIZE = 20;
export const CANVAS_WIDTH = 480;
export const CANVAS_HEIGHT = 480;
export const CELL = CANVAS_WIDTH / GRID_SIZE;
export const TICK_MS = 120;

export const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

export const COLORS = {
  background: "#161c21",
  grid: "#222a31",
  food: "#ff6b6b",
  snake: "#53d08c",
  snakeHead: "#2f8f5f",
};
