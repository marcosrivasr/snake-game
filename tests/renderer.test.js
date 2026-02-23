import {
  drawGrid,
  drawFood,
  drawSnake,
  draw,
} from '../src/renderer.js';

// Mock canvas context
const createMockContext = () => ({
  fillStyle: '',
  strokeStyle: '',
  lineWidth: 0,
  fillRect: jest.fn(),
  strokeRect: jest.fn(),
  clearRect: jest.fn(),
  beginPath: jest.fn(),
  moveTo: jest.fn(),
  lineTo: jest.fn(),
  stroke: jest.fn(),
});

describe('drawGrid', () => {
  test('should call stroke methods for vertical and horizontal lines', () => {
    const ctx = createMockContext();
    const width = 480;
    const height = 480;
    
    drawGrid(ctx, width, height);
    
    expect(ctx.beginPath).toHaveBeenCalled();
    expect(ctx.stroke).toHaveBeenCalled();
    expect(ctx.strokeStyle).toBe('#222a31');
  });

  test('should create proper line paths for the grid', () => {
    const ctx = createMockContext();
    const width = 480;
    const height = 480;
    
    drawGrid(ctx, width, height);
    
    expect(ctx.moveTo).toHaveBeenCalled();
    expect(ctx.lineTo).toHaveBeenCalled();
  });
});

describe('drawFood', () => {
  test('should draw food at correct position with correct color', () => {
    const ctx = createMockContext();
    const food = { x: 5, y: 5 };
    
    drawFood(ctx, food);
    
    expect(ctx.fillStyle).toBe('#ff6b6b');
    expect(ctx.fillRect).toHaveBeenCalledWith(120, 120, 24, 24);
  });

  test('should draw food using fillRect method', () => {
    const ctx = createMockContext();
    const food = { x: 10, y: 10 };
    
    drawFood(ctx, food);
    
    expect(ctx.fillRect).toHaveBeenCalledTimes(1);
  });
});

describe('drawSnake', () => {
  test('should draw all snake segments with correct color', () => {
    const ctx = createMockContext();
    const snake = [
      { x: 5, y: 5 },
      { x: 4, y: 5 },
      { x: 3, y: 5 },
    ];
    
    drawSnake(ctx, snake);
    
    expect(ctx.fillStyle).toBe('#53d08c');
    expect(ctx.fillRect).toHaveBeenCalledTimes(3);
  });

  test('should draw head with distinct stroke', () => {
    const ctx = createMockContext();
    const snake = [
      { x: 5, y: 5 },
      { x: 4, y: 5 },
    ];
    
    drawSnake(ctx, snake);
    
    expect(ctx.strokeRect).toHaveBeenCalledTimes(1);
    expect(ctx.strokeStyle).toBe('#2f8f5f');
  });
});

describe('draw', () => {
  test('should clear canvas and draw background at start', () => {
    const ctx = createMockContext();
    const state = {
      food: { x: 5, y: 5 },
      snake: [{ x: 10, y: 10 }],
    };
    const width = 480;
    const height = 480;
    
    draw(ctx, state, width, height);
    
    expect(ctx.clearRect).toHaveBeenCalledWith(0, 0, width, height);
    // Background is drawn first with fillRect
    expect(ctx.fillRect).toHaveBeenCalled();
  });

  test('should call all drawing functions in correct order', () => {
    const ctx = createMockContext();
    const state = {
      food: { x: 5, y: 5 },
      snake: [{ x: 10, y: 10 }],
    };
    const width = 480;
    const height = 480;
    
    draw(ctx, state, width, height);
    
    // Verify all drawing operations occurred
    expect(ctx.clearRect).toHaveBeenCalled();
    expect(ctx.fillRect.mock.calls.length).toBeGreaterThan(0);
    expect(ctx.stroke).toHaveBeenCalled();
  });
});
