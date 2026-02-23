// Rendering functions
import { GRID_SIZE, CELL, COLORS } from './config.js';

/**
 * Draws the grid on the canvas
 * @param {CanvasRenderingContext2D} ctx - Canvas rendering context
 * @param {number} width - Canvas width
 * @param {number} height - Canvas height
 */
export function drawGrid(ctx, width, height) {
  ctx.strokeStyle = COLORS.grid;
  ctx.lineWidth = 1;
  for (let i = 0; i <= GRID_SIZE; i += 1) {
    const pos = i * CELL;
    ctx.beginPath();
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, height);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, pos);
    ctx.lineTo(width, pos);
    ctx.stroke();
  }
}

/**
 * Draws the food on the canvas
 * @param {CanvasRenderingContext2D} ctx - Canvas rendering context
 * @param {Object} food - Food position with x, y coordinates
 */
export function drawFood(ctx, food) {
  ctx.fillStyle = COLORS.food;
  ctx.fillRect(food.x * CELL, food.y * CELL, CELL, CELL);
}

/**
 * Draws the snake on the canvas
 * @param {CanvasRenderingContext2D} ctx - Canvas rendering context
 * @param {Array} snake - Array of snake segments with x, y coordinates
 */
export function drawSnake(ctx, snake) {
  ctx.fillStyle = COLORS.snake;
  snake.forEach((segment, index) => {
    ctx.fillRect(segment.x * CELL, segment.y * CELL, CELL, CELL);
    if (index === 0) {
      ctx.strokeStyle = COLORS.snakeHead;
      ctx.lineWidth = 2;
      ctx.strokeRect(segment.x * CELL, segment.y * CELL, CELL, CELL);
    }
  });
}

/**
 * Renders the complete game state
 * @param {CanvasRenderingContext2D} ctx - Canvas rendering context
 * @param {Object} state - Current game state
 * @param {number} width - Canvas width
 * @param {number} height - Canvas height
 */
export function draw(ctx, state, width, height) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = COLORS.background;
  ctx.fillRect(0, 0, width, height);
  drawGrid(ctx, width, height);
  drawFood(ctx, state.food);
  drawSnake(ctx, state.snake);
}
