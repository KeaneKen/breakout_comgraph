// Menyiapkan canvas serta posisi awal paddle dan bola, dijalankan sekali saat game dibuka.
function setup() {
  createCanvas(360, 640);
  resetPaddle();
  resetBall();
}

// Memperbarui dan menggambar ulang game di setiap frame.
function draw() {
  background(20);
  updatePaddle();
  updateBall();
  if (hasBallFallen()) {
    resetBall();
  }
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
