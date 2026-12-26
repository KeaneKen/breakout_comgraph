// Menyiapkan canvas dan posisi awal paddle, dijalankan sekali saat game dibuka.
function setup() {
  createCanvas(360, 640);
  resetPaddle();
}

// Memperbarui dan menggambar ulang game di setiap frame.
function draw() {
  background(20);
  updatePaddle();
  drawPaddle();
}
