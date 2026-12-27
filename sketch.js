// Menyiapkan canvas serta posisi awal paddle, bola, dan brick, dijalankan sekali saat game dibuka.
function setup() {
  createCanvas(360, 640);
  resetPaddle();
  resetBall();
  resetBricks();
  resetLives();
}

// Memperbarui dan menggambar ulang game di setiap frame.
function draw() {
  background(20);
  if (hasNoLivesLeft()) {
    drawGameOverScreen();
    return;
  }
  updatePaddle();
  rememberBallPosition();
  updateBall();
  bounceOffBricks();
  if (hasBallFallen()) {
    loseLife();
    if (!hasNoLivesLeft()) {
      resetBall();
    }
  }
  drawBricks();
  drawPaddle();
  drawBall();
}

// Meluncurkan bola saat mouse diklik.
function mousePressed() {
  if (hasNoLivesLeft()) {
    return;
  }
  launchBall();
}

// Meluncurkan bola saat spasi ditekan.
function keyPressed() {
  if (hasNoLivesLeft()) {
    return;
  }
  launchBallWithSpace();
}
