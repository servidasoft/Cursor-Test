# Guess the Number test

A simple browser game where you try to guess a secret number between 1 and 10. You have 3 guesses. After each wrong guess, you get a "Too high!" or "Too low!" hint.

## How to Play

1. Open the game in a browser.
2. Click a number button (1–10).
3. Use the hints to narrow down the secret number.
4. Win by guessing correctly, or lose if you run out of guesses.
5. Click **Play Again** to start a new round.

## Running the Project

This project uses ES modules (`type="module"`), so it must be served over HTTP — opening `index.html` directly from the file system may not work in all browsers.

### Option 1: VS Code / Cursor Live Server

Open the project folder and use a local server extension (e.g. Live Server) to serve `index.html`.

### Option 2: Python

```bash
# Python 3
python -m http.server 8000
```

Then visit: http://localhost:8000

### Option 3: Node.js

```bash
npx serve .
```

## Project Structure

```
├── index.html       # Page markup and DOM element IDs
├── css/
│   └── styles.css   # Layout and game styling
└── js/
    ├── config.js    # Game constants (range, max guesses)
    ├── game.js      # GuessGame class — core game logic
    └── main.js      # Entry point — wires DOM to the game
```

## Configuration

Edit `js/config.js` to change game settings:

| Constant      | Default | Description             |
|---------------|---------|-------------------------|
| `MIN`         | 1       | Lowest possible number  |
| `MAX`         | 10      | Highest possible number |
| `MAX_GUESSES` | 3       | Guesses allowed per game |

## How It Works

1. **`main.js`** waits for `DOMContentLoaded`, then creates a `GuessGame` instance with references to the grid, message, guesses counter, and play-again button.
2. **`game.js`** picks a random secret number, builds number buttons in the grid, and handles clicks:
   - Correct guess → win
   - Wrong guess → button marked wrong, hint shown, guesses decremented
   - No guesses left → lose
3. **`index.html`** provides the static structure; JavaScript updates text and button states at runtime.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES modules, no frameworks or build step)

## Browser Support

Works in modern browsers that support ES modules (Chrome, Firefox, Safari, Edge).
