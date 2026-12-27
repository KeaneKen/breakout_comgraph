const paddleY = 600;
const paddleHeight = 12;
const paddleSpeed = 8;

let paddleWidth = 80;
let paddleCenterX;

// Mengembalikan paddle ke tengah canvas.
function resetPaddle() {
  paddleCenterX = width / 2;
}

// Menggerakkan paddle dengan mouse atau tombol panah, lalu menahannya di dalam canvas.
function updatePaddle() {
  const mouseMovedSideways = mouseX !== pmouseX;
  if (mouseMovedSideways) {
    paddleCenterX = mouseX;
  }

  if (keyIsDown(LEFT_ARROW)) {
    paddleCenterX -= paddleSpeed;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    paddleCenterX += paddleSpeed;
  }

  const halfWidth = paddleWidth / 2;
  paddleCenterX = constrain(paddleCenterX, halfWidth, width - halfWidth);
}

// Menggambar paddle sebagai kotak putih di bagian bawah canvas.
function drawPaddle() {
  noStroke();
  fill(255);
  rect(paddleCenterX - paddleWidth / 2, paddleY, paddleWidth, paddleHeight);
}

// Mencegah halaman ikut scroll, juga selama tombol panah ditahan.
function preventArrowKeyScroll(event) {
  if (event.key.startsWith("Arrow")) {
    event.preventDefault();
  }
}

window.addEventListener("keydown", preventArrowKeyScroll);
