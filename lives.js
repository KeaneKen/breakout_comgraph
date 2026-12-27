const startingLives = 3;

let lives;

function resetLives() {
  lives = startingLives;
}

function loseLife() {
  lives -= 1;
}

function hasNoLivesLeft() {
  return lives === 0;
}
