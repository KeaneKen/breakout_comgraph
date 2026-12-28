const startingLives = 3;

let lives;

// Mengembalikan nyawa ke jumlah awal.
function resetLives() {
  lives = startingLives;
}

// Mengurangi satu nyawa.
function loseLife() {
  lives -= 1;
}

// Mengecek apakah nyawa sudah habis.
function hasNoLivesLeft() {
  return lives === 0;
}
