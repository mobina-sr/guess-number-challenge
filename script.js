"use strict";

let secretNumber = Math.trunc(Math.random() * 50) + 1;
let score = 20;
let highscore = 0;

const displayMessage = function (message) {
  document.querySelector(".message").textContent = message;
};

const displayScore = function (text) {
  document.querySelector(".score").textContent = text;
};

document.querySelector(".check").addEventListener("click", function () {
  const guess = Number(document.querySelector(".guess").value);
  console.log(guess);

  //
  if (!guess) {
    displayMessage("⚠️There is NO number!");
  }
  //
  else if (guess === secretNumber) {
    displayMessage("🎉Correct number.");
    displayScore("Secret number: " + secretNumber);
    if (score > highscore) {
      highscore = score;
      document.querySelector(".best-score").textContent =
        "Best Score: " + highscore;
    }
  } else if (guess !== secretNumber) {
    if (score > 1) {
      displayMessage(guess > secretNumber ? "❗Too high." : "❗Too low.");
      score--;
      displayScore("Attempts left: " + score);
    } else {
      displayMessage("🙁You lost the game.");
      displayScore(0);
    }
  }
  //
});

document.querySelector(".again").addEventListener("click", function () {
  secretNumber = Math.trunc(Math.random() * 50) + 1;
  score = 20;
  displayScore("Attempts left: " + score);
  displayMessage("Type your guess!");
  document.querySelector(".guess").value = "";
});
