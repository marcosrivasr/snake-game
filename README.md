# Snake Game

A classic Snake game implementation built with vanilla JavaScript.

## Project Structure

```
├── src/
│   ├── config.js      # Game constants and configuration
│   ├── game.js        # Core game logic
│   ├── renderer.js    # Canvas rendering functions
│   ├── input.js       # Input handling
│   └── main.js        # Game initialization and main loop
├── tests/             # Unit tests
├── index.html         # Main HTML file
├── styles.css         # Styles
└── package.json       # Project dependencies
```

## Installation

```bash
npm install
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## How to Play

Open `index.html` in a browser and use:
- **Arrow Keys** or **WASD** to move
- **Space** to start/pause
- **R** to restart

## Game Controls

- Move up: Arrow Up or W
- Move down: Arrow Down or S
- Move left: Arrow Left or A
- Move right: Arrow Right or D
- Start/Pause: Space
- Restart: R
