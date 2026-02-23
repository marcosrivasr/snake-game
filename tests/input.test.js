import {
  getStatusMessage,
  updateStatus,
  updateScore,
  handleKey,
} from '../src/input.js';

describe('getStatusMessage', () => {
  test('should return game over message when gameOver is true', () => {
    const state = { gameOver: true };
    const message = getStatusMessage(state);
    
    expect(message).toBe("Game Over - Press R to Restart");
  });

  test('should return paused message when game is paused', () => {
    const state = { gameOver: false, paused: true };
    const message = getStatusMessage(state);
    
    expect(message).toBe("Paused");
  });

  test('should return running message when game is running', () => {
    const state = { gameOver: false, paused: false, running: true };
    const message = getStatusMessage(state);
    
    expect(message).toBe("Running");
  });

  test('should return start message when game is not running', () => {
    const state = { gameOver: false, paused: false, running: false };
    const message = getStatusMessage(state);
    
    expect(message).toBe("Press Space to Start");
  });
});

describe('updateStatus', () => {
  test('should update element textContent with status message', () => {
    const element = { textContent: '' };
    const state = { gameOver: false, paused: false, running: true };
    
    updateStatus(element, state);
    
    expect(element.textContent).toBe("Running");
  });

  test('should update element for game over state', () => {
    const element = { textContent: '' };
    const state = { gameOver: true };
    
    updateStatus(element, state);
    
    expect(element.textContent).toBe("Game Over - Press R to Restart");
  });
});

describe('updateScore', () => {
  test('should update element textContent with score as string', () => {
    const element = { textContent: '' };
    
    updateScore(element, 42);
    
    expect(element.textContent).toBe('42');
  });

  test('should convert number to string', () => {
    const element = { textContent: '' };
    
    updateScore(element, 0);
    
    expect(element.textContent).toBe('0');
    expect(typeof element.textContent).toBe('string');
  });
});

describe('handleKey', () => {
  test('should start game on spacebar press when not running', () => {
    const event = { key: ' ', preventDefault: jest.fn() };
    const state = {
      running: false,
      gameOver: false,
      direction: 'right',
    };
    
    const newState = handleKey(event, state);
    
    expect(newState.running).toBe(true);
    expect(event.preventDefault).toHaveBeenCalled();
  });

  test('should toggle pause on spacebar press when running', () => {
    const event = { key: ' ', preventDefault: jest.fn() };
    const state = {
      running: true,
      paused: false,
      gameOver: false,
    };
    
    const newState = handleKey(event, state);
    
    expect(newState.paused).toBe(true);
  });

  test('should reset game on R key press', () => {
    const event = { key: 'r', preventDefault: jest.fn() };
    const state = {
      score: 10,
      running: true,
    };
    
    const newState = handleKey(event, state);
    
    expect(newState.score).toBe(0);
    expect(newState.running).toBe(false);
  });

  test('should change direction on arrow key press', () => {
    const event = { key: 'arrowup', preventDefault: jest.fn() };
    const state = {
      direction: 'right',
      nextDirection: 'right',
      running: true,
    };
    
    const newState = handleKey(event, state);
    
    expect(newState.nextDirection).toBe('up');
  });

  test('should handle WASD keys for direction', () => {
    const event = { key: 'w', preventDefault: jest.fn() };
    const state = {
      direction: 'right',
      nextDirection: 'right',
      running: true,
    };
    
    const newState = handleKey(event, state);
    
    expect(newState.nextDirection).toBe('up');
  });

  test('should start game on direction key when not running', () => {
    const event = { key: 'arrowright', preventDefault: jest.fn() };
    const state = {
      direction: 'right',
      nextDirection: 'right',
      running: false,
      gameOver: false,
    };
    
    const newState = handleKey(event, state);
    
    expect(newState.running).toBe(true);
  });
});
