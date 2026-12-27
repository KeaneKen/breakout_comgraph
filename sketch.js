// Menyiapkan canvas serta posisi awal paddle, bola, dan brick, dijalankan sekali saat game dibuka.
function setup() {
  createCanvas(360, 640);
  resetPaddle();
  resetBall();
  resetBricks();
}

// Memperbarui dan menggambar ulang game di setiap frame.
function draw() {
  background(20);
  updatePaddle();
  rememberBallPosition();
  updateBall();
  bounceOffBricks();
  if (hasBallFallen()) {
    resetBall();
  }
  drawBricks();
  drawPaddle();
  drawBall();
}

// Meluncurkan bola saat mouse diklik.
function mousePressed() {
  launchBall();
}

// Meluncurkan bola saat spasi ditekan.
function keyPressed() {
  launchBallWithSpace();
}
