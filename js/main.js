import { GuessGame } from "./game.js";

document.addEventListener("DOMContentLoaded", () => {
  const game = new GuessGame({
    grid: document.getElementById("grid"),
    messageEl: document.getElementById("message"),
    guessesLeftEl: document.getElementById("guessesLeft"),
    playAgainBtn: document.getElementById("playAgain"),
  });

  game.init();
});
