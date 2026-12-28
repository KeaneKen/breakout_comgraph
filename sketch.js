// Menyiapkan canvas serta posisi awal paddle, bola, dan brick, dijalankan sekali saat game dibuka.
function setup() {
  createCanvas(360, 640);
  resetGame();
}

// Memperbarui dan menggambar ulang game di setiap frame.
function draw() {
  background(20);
  if (currentScreen === "start") {
    drawStartScreen();
  } else if (currentScreen === "playing") {
    playGame();
  } else if (currentScreen === "win") {
    drawWinScreen();
  } else if (currentScreen === "gameOver") {
    drawGameOverScreen();
  }
}

// Mengurus klik tombol Main dan Main lagi, atau meluncurkan bola saat bermain.
function mousePressed() {
  if (currentScreen === "start") {
    if (isMouseOnButton(startButtonY)) {
      currentScreen = "playing";
    }
  } else if (currentScreen === "playing") {
    launchBall();
  } else if (isMouseOnButton(playAgainButtonY)) {
    resetGame();
    currentScreen = "start";
  }
}

// Meluncurkan bola saat spasi ditekan.
function keyPressed() {
  if (currentScreen === "playing") {
    launchBallWithSpace();
  }
}

// Mengulang semua bagian game dari awal.
function resetGame() {
  resetPaddle();
  resetBall();
  resetBricks();
  resetLives();
  level = 1;
}

// Menjalankan permainan, lalu mengecek menang atau kalah.
function playGame() {
  updatePaddle();
  rememberBallPosition();
  updateBall();
  bounceOffBricks();
  if (areAllBricksBroken()) {
    currentScreen = "win";
  } else if (hasBallFallen()) {
    loseLife();
    if (hasNoLivesLeft()) {
      currentScreen = "gameOver";
    } else {
      resetBall();
    }
  }
  drawBricks();
  drawPaddle();
  drawBall();
  drawHud();
}
