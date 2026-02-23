# Snake Game - Technical Specification Document

**Version:** 1.0.0  
**Date:** February 22, 2026  
**Project:** Classic Snake Game

---

## 1. Project Overview

### 1.1 Purpose
A browser-based implementation of the classic Snake game using vanilla JavaScript with modular architecture, canvas rendering, and comprehensive test coverage.

### 1.2 Scope
The game provides a fully playable Snake experience with:
- Keyboard and on-screen touch controls
- Score tracking
- Pause/resume functionality
- Game state management
- Responsive canvas rendering

### 1.3 Target Platform
- Modern web browsers with HTML5 Canvas support
- Desktop and mobile devices
- No external runtime dependencies

---

## 2. System Architecture

### 2.1 Architecture Pattern
The project follows a **modular, functional architecture** with clear separation of concerns:

```
┌─────────────┐
│   main.js   │  ← Entry point, game loop, event coordination
└──────┬──────┘
       │
   ┌───┴───┬─────────┬──────────┐
   │       │         │          │
┌──▼──┐ ┌─▼────┐ ┌──▼──────┐ ┌─▼──────┐
│game │ │render│ │ input   │ │ config │
└─────┘ └──────┘ └─────────┘ └────────┘
  │        │          │           │
  └────────┴──────────┴───────────┘
           Pure Functions
```

### 2.2 Module Structure

| Module | Responsibility | Exports |
|--------|----------------|---------|
| `config.js` | Constants and configuration | Grid size, colors, directions, tick rate |
| `game.js` | Core game logic | State management, collision detection, game rules |
| `renderer.js` | Canvas rendering | Draw functions for grid, snake, food |
| `input.js` | Input handling | Keyboard/button handlers, status updates |
| `main.js` | Application lifecycle | Initialization, game loop, event wiring |

### 2.3 Technology Stack
- **Language:** JavaScript (ES6 modules)
- **Rendering:** HTML5 Canvas API
- **Testing:** Jest with jsdom
- **Dev Server:** http-server
- **Build Tools:** Babel for test transpilation

---

## 3. Core Components

### 3.1 Game State Structure

```javascript
{
  snake: Array<{x: number, y: number}>,  // Snake segments
  direction: string,                      // Current direction
  nextDirection: string,                  // Queued direction
  food: {x: number, y: number},          // Food position
  score: number,                         // Current score
  running: boolean,                      // Game started
  gameOver: boolean,                     // Game ended
  paused: boolean                        // Game paused
}
```

### 3.2 Configuration Constants

| Constant | Value | Description |
|----------|-------|-------------|
| `GRID_SIZE` | 20 | Grid dimensions (20×20) |
| `CANVAS_WIDTH` | 480px | Canvas width |
| `CANVAS_HEIGHT` | 480px | Canvas height |
| `CELL` | 24px | Cell size (480/20) |
| `TICK_MS` | 120ms | Game update interval |

### 3.3 Direction System

Four directional vectors with collision prevention:
- **Up:** `{x: 0, y: -1}`
- **Down:** `{x: 0, y: 1}`
- **Left:** `{x: -1, y: 0}`
- **Right:** `{x: 1, y: 0}`

Opposite directions cannot be selected consecutively to prevent instant self-collision.

---

## 4. Game Logic and Rules

### 4.1 Initialization
1. Snake spawns with 3 segments at position (7,10), (8,10), (9,10)
2. Initial direction: right
3. Food spawned at random unoccupied position
4. Score starts at 0
5. Game state: not running, waiting for start

### 4.2 Game Loop
```
Every TICK_MS (120ms):
  1. Check if game is running and not paused
  2. Calculate next head position based on direction
  3. Check for collisions (walls, self)
  4. If collision → Game Over
  5. If food eaten → Increase score, grow snake, spawn new food
  6. If no food → Move snake (add head, remove tail)
  7. Update game state
  8. Render frame
```

### 4.3 Collision Detection

**Wall Collision:**
- Occurs when head position x < 0 or x ≥ 20
- Occurs when head position y < 0 or y ≥ 20

**Self Collision:**
- Occurs when head position matches any body segment position

**Food Collision:**
- Occurs when head position matches food position
- Results in score increment and snake growth

### 4.4 Food Spawning Algorithm
```
1. Create set of all occupied positions (snake segments)
2. Generate random position (x, y) where 0 ≤ x,y < GRID_SIZE
3. If position occupied, repeat step 2
4. Return valid unoccupied position
```

### 4.5 Direction Validation
- Cannot change to opposite direction of current movement
- Prevents instant self-collision (e.g., moving right cannot change to left)
- Direction changes queued as `nextDirection`
- Applied on next game tick

---

## 5. User Interface

### 5.1 Layout Components

```
┌─────────────────────────────────┐
│  Header (HUD)                   │
│  Snake | Score: 0 | Status      │
├─────────────────────────────────┤
│                                 │
│  Canvas (480×480px)            │
│  Game Board                     │
│                                 │
├─────────────────────────────────┤
│  On-Screen Controls             │
│        ↑                        │
│      ←  ↓  →                    │
│  [Restart]  [Pause]            │
├─────────────────────────────────┤
│  Footer - Control Help          │
└─────────────────────────────────┘
```

### 5.2 Control Scheme

**Keyboard Controls:**
- **Arrow Keys / WASD:** Directional movement
- **Space:** Start game / Toggle pause
- **R:** Restart game

**On-Screen Controls:**
- **Directional Buttons:** ↑ ↓ ← →
- **Restart Button:** Reset game to initial state
- **Pause Button:** Pause/resume game

### 5.3 Status Messages
- **"Press Space to Start"** - Initial state
- **"Running"** - Game in progress
- **"Paused"** - Game paused
- **"Game Over - Press R to Restart"** - Collision occurred

### 5.4 Visual Design

**Color Scheme:**
| Element | Color | Hex Code |
|---------|-------|----------|
| Background | Dark Gray | `#161c21` |
| Grid Lines | Medium Gray | `#222a31` |
| Snake Body | Green | `#53d08c` |
| Snake Head | Dark Green | `#2f8f5f` |
| Food | Red | `#ff6b6b` |

**Rendering Details:**
- Grid lines: 1px stroke
- Snake head: 2px border outline
- Cell size: 24×24px
- Anti-aliasing disabled for crisp pixels

---

## 6. Technical Specifications

### 6.1 Game Loop Implementation
Uses `requestAnimationFrame` for smooth rendering with manual timing control:
```javascript
- requestAnimationFrame provides ~60 FPS rendering
- Manual tick timing at 120ms intervals for game logic
- Separation of render rate from game logic rate
- Timestamp-based delta calculation for consistent speed
```

### 6.2 State Management
- **Immutable State Updates:** All state changes return new state objects
- **Pure Functions:** Game logic has no side effects
- **Single Source of Truth:** One state object managed in main.js
- **Event-Driven Updates:** State updates triggered by user input or game ticks

### 6.3 Module Dependencies
```
main.js
  ├── game.js
  │   └── config.js
  ├── renderer.js
  │   └── config.js
  ├── input.js
  │   └── game.js
  │       └── config.js
  └── config.js
```

### 6.4 Performance Considerations
- Canvas cleared and redrawn each frame
- Grid drawn on every frame (could be optimized with layer caching)
- No DOM manipulation during game loop
- Efficient collision detection using Set for food spawning
- Linear array operations for snake movement

---

## 7. Testing

### 7.1 Test Coverage
Comprehensive unit tests using Jest:

**game.test.js** - Core game logic:
- `spawnFood()` - Food spawning logic
- `createInitialState()` - State initialization
- `isOpposite()` - Direction validation
- `setDirection()` - Direction changes
- `hitWall()` - Wall collision detection
- `hitSelf()` - Self collision detection
- `ateFood()` - Food collision detection
- `step()` - Game state progression
- `resetGame()` - State reset
- `togglePause()` - Pause functionality
- `startGame()` - Game initialization

**renderer.test.js** - Rendering functions:
- `drawGrid()` - Grid rendering
- `drawFood()` - Food rendering
- `drawSnake()` - Snake rendering
- `draw()` - Complete scene rendering

**input.test.js** - Input handling:
- `getStatusMessage()` - Status text generation
- `updateStatus()` - Status display updates
- `updateScore()` - Score display updates
- `handleKey()` - Keyboard event processing

### 7.2 Test Environment
- **Framework:** Jest 29.7.0
- **Environment:** jsdom (browser simulation)
- **Transpilation:** Babel with ES6 preset
- **Coverage Reporting:** Built-in Jest coverage

### 7.3 Running Tests
```bash
npm test              # Run all tests
npm run test:watch    # Watch mode
npm run test:coverage # Generate coverage report
```

---

## 8. API Reference

### 8.1 Game Module (`game.js`)

#### `createInitialState() → Object`
Creates and returns the initial game state with default values.

#### `spawnFood(snake: Array) → {x: number, y: number}`
Generates a random food position not occupied by the snake.

#### `setDirection(state: Object, dirName: string) → Object`
Validates and updates the next direction if not opposite to current.

#### `step(state: Object) → Object`
Advances the game by one tick, updating snake position and checking collisions.

#### `resetGame() → Object`
Returns a fresh initial game state.

#### `startGame(state: Object) → Object`
Starts the game if not in game over state.

#### `togglePause(state: Object) → Object`
Toggles pause state if game is running.

#### `hitWall(position: Object) → boolean`
Checks if position is outside grid boundaries.

#### `hitSelf(snake: Array, position: Object) → boolean`
Checks if position collides with any snake segment.

#### `ateFood(head: Object, food: Object) → boolean`
Checks if head position matches food position.

### 8.2 Renderer Module (`renderer.js`)

#### `draw(ctx: Context2D, state: Object, width: number, height: number) → void`
Renders the complete game scene.

#### `drawGrid(ctx: Context2D, width: number, height: number) → void`
Draws the grid lines on the canvas.

#### `drawFood(ctx: Context2D, food: Object) → void`
Renders the food at specified position.

#### `drawSnake(ctx: Context2D, snake: Array) → void`
Renders the snake with distinctive head styling.

### 8.3 Input Module (`input.js`)

#### `handleKey(event: KeyboardEvent, state: Object) → Object`
Processes keyboard input and returns updated state.

#### `getStatusMessage(state: Object) → string`
Returns appropriate status message for current game state.

#### `updateStatus(element: HTMLElement, state: Object) → void`
Updates DOM element with current status message.

#### `updateScore(element: HTMLElement, score: number) → void`
Updates DOM element with current score value.

---

## 9. File Structure

```
snake-game/
├── index.html              # Entry HTML file with canvas and controls
├── styles.css              # Game styling
├── package.json            # Dependencies and scripts
├── jest.config.js          # Jest test configuration
├── README.md               # User documentation
├── SPEC.md                 # This specification document
├── src/
│   ├── config.js          # Game constants (20 lines)
│   ├── game.js            # Core logic (183 lines)
│   ├── renderer.js        # Canvas rendering (71 lines)
│   ├── input.js           # Input handling (107 lines)
│   └── main.js            # Main loop and init (80 lines)
├── tests/
│   ├── game.test.js       # Game logic tests
│   ├── renderer.test.js   # Rendering tests
│   └── input.test.js      # Input handling tests
└── old/                   # Legacy files (archived)
```

**Total Source Lines:** ~461 lines of JavaScript  
**Test Coverage:** All core functions covered

---

## 10. Development Workflow

### 10.1 Local Development
```bash
# Install dependencies
npm install

# Run development server
npm start

# Open browser to http://localhost:8080
```

### 10.2 Testing Workflow
```bash
# Run tests once
npm test

# Run tests in watch mode (TDD)
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### 10.3 Code Organization Principles
1. **Pure Functions:** All game logic is pure and stateless
2. **Immutability:** State updates create new objects
3. **Single Responsibility:** Each module has one clear purpose
4. **Testability:** Functions designed for easy unit testing
5. **ES6 Modules:** Native module system, no bundler required

---

## 11. Known Limitations

1. **Grid-based movement:** Snake moves in discrete cells, not smooth motion
2. **Fixed speed:** Tick rate is constant (no difficulty progression)
3. **No difficulty levels:** Single game mode only
4. **No high score persistence:** Score resets on page reload
5. **No mobile touch controls:** On-screen buttons only
6. **Grid redraw overhead:** Full grid redrawn each frame
7. **No sound effects:** Silent gameplay
8. **No visual effects:** No animations or particle effects

---

## 12. Future Enhancements

### 12.1 Potential Features
- [ ] Progressive difficulty (speed increase with score)
- [ ] Multiple difficulty levels
- [ ] High score persistence (localStorage)
- [ ] Sound effects and background music
- [ ] Power-ups and special food items
- [ ] Obstacles and walls
- [ ] Multiple game modes (timed, survival, etc.)
- [ ] Mobile touch swipe controls
- [ ] Animations and visual effects
- [ ] Multiplayer support
- [ ] Customizable themes and colors
- [ ] Leaderboard system

### 12.2 Technical Improvements
- [ ] Optimize rendering with layer caching
- [ ] Add TypeScript for type safety
- [ ] Implement service worker for offline play
- [ ] Add game save/resume functionality
- [ ] Optimize food spawning algorithm
- [ ] Add accessibility features (screen reader support)
- [ ] Implement adaptive frame rate
- [ ] Add performance monitoring

---

## 13. Accessibility

### 13.1 Current Features
- ARIA labels on canvas and control buttons
- Keyboard navigation support
- Clear status messages
- High contrast color scheme

### 13.2 Accessibility Gaps
- No screen reader announcements for game events
- No keyboard focus indicators on buttons
- Canvas content not accessible to screen readers
- No reduced motion preferences

---

## 14. Browser Compatibility

### 14.1 Requirements
- **ES6 Module Support:** Required
- **Canvas API:** Required
- **RequestAnimationFrame:** Required
- **Arrow Functions:** Required

### 14.2 Tested Browsers
- Chrome/Edge 80+
- Firefox 75+
- Safari 13+
- Mobile Safari (iOS 13+)
- Chrome Mobile (Android 8+)

---

## 15. License

**MIT License** - Open source, free to use and modify.

---

## 16. Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | Feb 2026 | Initial release with core gameplay |

---

## Appendix A: Algorithm Complexity

| Function | Time Complexity | Space Complexity |
|----------|----------------|------------------|
| `spawnFood()` | O(n) average, O(n²) worst | O(n) |
| `step()` | O(1) | O(1) |
| `hitSelf()` | O(n) | O(1) |
| `hitWall()` | O(1) | O(1) |
| `drawSnake()` | O(n) | O(1) |
| `drawGrid()` | O(g) where g=GRID_SIZE | O(1) |

*n = snake length, typically 3-400 segments*

---

## Appendix B: Configuration Reference

All configuration values can be modified in [src/config.js](src/config.js):

```javascript
export const GRID_SIZE = 20;      // Change grid dimensions
export const TICK_MS = 120;       // Adjust game speed
export const COLORS = { ... };    // Customize colors
```

**Note:** Changing `GRID_SIZE` requires updating `CANVAS_WIDTH` and `CANVAS_HEIGHT` proportionally.

---

**Document End**
