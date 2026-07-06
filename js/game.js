import { MAX_GUESSES, MIN, MAX } from "./config.js";

export class GuessGame {
  constructor({ grid, messageEl, guessesLeftEl, playAgainBtn }) {
    this.grid = grid;
    this.messageEl = messageEl;
    this.guessesLeftEl = guessesLeftEl;
    this.playAgainBtn = playAgainBtn;

    this.secretNumber = 0;
    this.guessesLeft = MAX_GUESSES;
    this.gameOver = false;

    this.playAgainBtn.addEventListener("click", () => this.init());
  }

  init() {
    this.secretNumber = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;
    this.guessesLeft = MAX_GUESSES;
    this.gameOver = false;

    this.messageEl.textContent = "Pick a number!";
    this.messageEl.className = "message";
    this.playAgainBtn.classList.remove("visible");
    this.updateGuessesLeft();
    this.buildGrid();
  }

  buildGrid() {
    this.grid.innerHTML = "";

    for (let n = MIN; n <= MAX; n++) {
      const btn = document.createElement("button");
      btn.className = "guess-btn";
      btn.textContent = n;
      btn.addEventListener("click", () => this.handleGuess(n, btn));
      this.grid.appendChild(btn);
    }
  }

  updateGuessesLeft() {
    this.guessesLeftEl.textContent = `Guesses left: ${this.guessesLeft}`;
  }

  disableAllButtons() {
    this.grid.querySelectorAll(".guess-btn").forEach((btn) => {
      btn.disabled = true;
    });
  }

  handleGuess(guess, btn) {
    if (this.gameOver) return;

    btn.disabled = true;

    if (guess === this.secretNumber) {
      this.endGame(
        `Correct! The number was ${this.secretNumber}. You win!`,
        "message win"
      );
      return;
    }

    btn.classList.add("wrong");
    this.guessesLeft--;

    if (this.guessesLeft === 0) {
      this.endGame(
        `Out of guesses! The number was ${this.secretNumber}.`,
        "message lose"
      );
      return;
    }

    const hint = guess < this.secretNumber ? "Too low!" : "Too high!";
    this.messageEl.textContent = `${hint} Try again.`;
    this.messageEl.className = "message hint";
    this.updateGuessesLeft();
  }

  endGame(message, className) {
    this.gameOver = true;
    this.messageEl.textContent = message;
    this.messageEl.className = className;
    this.disableAllButtons();
    this.playAgainBtn.classList.add("visible");
  }
}
