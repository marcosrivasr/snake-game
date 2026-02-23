import {
  spawnFood,
  createInitialState,
  isOpposite,
  setDirection,
  hitWall,
  hitSelf,
  ateFood,
  step,
  resetGame,
  togglePause,
  startGame,
} from '../src/game.js';

describe('spawnFood', () => {
  test('should return a valid position object with x and y coordinates', () => {
    const snake = [{ x: 5, y: 5 }];
    const food = spawnFood(snake);
    
    expect(food).toHaveProperty('x');
    expect(food).toHaveProperty('y');
    expect(typeof food.x).toBe('number');
    expect(typeof food.y).toBe('number');
  });

  test('should not spawn food on snake position', () => {
    const snake = [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 2, y: 0 },
    ];
    const food = spawnFood(snake);
    
    const onSnake = snake.some(segment => 
      segment.x === food.x && segment.y === food.y
    );
    expect(onSnake).toBe(false);
  });
});

describe('createInitialState', () => {
  test('should return a state object with all required properties', () => {
    const state = createInitialState();
    
    expect(state).toHaveProperty('snake');
    expect(state).toHaveProperty('direction');
    expect(state).toHaveProperty('nextDirection');
    expect(state).toHaveProperty('food');
    expect(state).toHaveProperty('score');
    expect(state).toHaveProperty('running');
    expect(state).toHaveProperty('gameOver');
    expect(state).toHaveProperty('paused');
  });

  test('should initialize with correct default values', () => {
    const state = createInitialState();
    
    expect(state.snake.length).toBe(3);
    expect(state.direction).toBe('right');
    expect(state.score).toBe(0);
    expect(state.running).toBe(false);
    expect(state.gameOver).toBe(false);
    expect(state.paused).toBe(false);
  });
});

describe('isOpposite', () => {
  test('should return true for opposite directions', () => {
    const up = { x: 0, y: -1 };
    const down = { x: 0, y: 1 };
    
    expect(isOpposite(up, down)).toBe(true);
    expect(isOpposite(down, up)).toBe(true);
  });

  test('should return false for non-opposite directions', () => {
    const up = { x: 0, y: -1 };
    const right = { x: 1, y: 0 };
    
    expect(isOpposite(up, right)).toBe(false);
    expect(isOpposite(null, up)).toBe(false);
  });
});

describe('setDirection', () => {
  test('should update nextDirection when valid', () => {
    const state = {
      direction: 'right',
      nextDirection: 'right',
    };
    
    const newState = setDirection(state, 'up');
    expect(newState.nextDirection).toBe('up');
  });

  test('should not allow opposite direction change', () => {
    const state = {
      direction: 'right',
      nextDirection: 'right',
    };
    
    const newState = setDirection(state, 'left');
    expect(newState.nextDirection).toBe('right');
  });
});

describe('hitWall', () => {
  test('should return true when position is out of bounds', () => {
    expect(hitWall({ x: -1, y: 5 })).toBe(true);
    expect(hitWall({ x: 20, y: 5 })).toBe(true);
    expect(hitWall({ x: 5, y: -1 })).toBe(true);
    expect(hitWall({ x: 5, y: 20 })).toBe(true);
  });

  test('should return false when position is within bounds', () => {
    expect(hitWall({ x: 0, y: 0 })).toBe(false);
    expect(hitWall({ x: 10, y: 10 })).toBe(false);
    expect(hitWall({ x: 19, y: 19 })).toBe(false);
  });
});

describe('hitSelf', () => {
  test('should return true when position collides with snake', () => {
    const snake = [
      { x: 5, y: 5 },
      { x: 4, y: 5 },
      { x: 3, y: 5 },
    ];
    
    expect(hitSelf(snake, { x: 5, y: 5 })).toBe(true);
    expect(hitSelf(snake, { x: 3, y: 5 })).toBe(true);
  });

  test('should return false when position does not collide', () => {
    const snake = [
      { x: 5, y: 5 },
      { x: 4, y: 5 },
    ];
    
    expect(hitSelf(snake, { x: 6, y: 5 })).toBe(false);
    expect(hitSelf(snake, { x: 5, y: 6 })).toBe(false);
  });
});

describe('ateFood', () => {
  test('should return true when head position matches food position', () => {
    const head = { x: 10, y: 10 };
    const food = { x: 10, y: 10 };
    
    expect(ateFood(head, food)).toBe(true);
  });

  test('should return false when positions do not match', () => {
    const head = { x: 10, y: 10 };
    const food = { x: 11, y: 10 };
    
    expect(ateFood(head, food)).toBe(false);
  });
});

describe('step', () => {
  test('should move snake forward in current direction', () => {
    const state = {
      snake: [{ x: 5, y: 5 }, { x: 4, y: 5 }],
      direction: 'right',
      nextDirection: 'right',
      food: { x: 10, y: 10 },
      score: 0,
      running: true,
      paused: false,
      gameOver: false,
    };
    
    const newState = step(state);
    expect(newState.snake[0]).toEqual({ x: 6, y: 5 });
    expect(newState.snake.length).toBe(2);
  });

  test('should not update state when game is not running', () => {
    const state = {
      snake: [{ x: 5, y: 5 }],
      running: false,
      paused: false,
      gameOver: false,
    };
    
    const newState = step(state);
    expect(newState).toBe(state);
  });
});

describe('resetGame', () => {
  test('should return a fresh initial state', () => {
    const state = resetGame();
    
    expect(state.score).toBe(0);
    expect(state.running).toBe(false);
    expect(state.gameOver).toBe(false);
  });

  test('should create a new snake at starting position', () => {
    const state = resetGame();
    
    expect(state.snake.length).toBe(3);
    expect(state.direction).toBe('right');
  });
});

describe('togglePause', () => {
  test('should toggle paused state when game is running', () => {
    const state = {
      running: true,
      paused: false,
    };
    
    const newState = togglePause(state);
    expect(newState.paused).toBe(true);
  });

  test('should not toggle when game is not running', () => {
    const state = {
      running: false,
      paused: false,
    };
    
    const newState = togglePause(state);
    expect(newState.paused).toBe(false);
  });
});

describe('startGame', () => {
  test('should set running to true and paused to false', () => {
    const state = {
      running: false,
      paused: false,
      gameOver: false,
    };
    
    const newState = startGame(state);
    expect(newState.running).toBe(true);
    expect(newState.paused).toBe(false);
  });

  test('should not start game when gameOver is true', () => {
    const state = {
      running: false,
      gameOver: true,
    };
    
    const newState = startGame(state);
    expect(newState.running).toBe(false);
  });
});
