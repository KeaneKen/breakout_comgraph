const ballRadius = 8;
const maxBounceAngle = Math.PI / 3;
const playAreaTop = 64;

let ballSpeed = 7;
let ballX;
let ballY;
let ballDirectionX = 0;
let ballDirectionY = -1;
let isBallLaunched = false;
let previousPaddleCenterX;

// Menaruh bola tepat di atas bagian tengah paddle.
function placeBallOnPaddle() {
  ballX = paddleCenterX;
  ballY = paddleY - ballRadius;
}

// Mengembalikan bola ke atas paddle dan menunggu diluncurkan lagi.
function resetBall() {
  isBallLaunched = false;
  placeBallOnPaddle();
}

// Meluncurkan bola lurus ke atas, hanya kalau bola masih diam di paddle.
function launchBall() {
  if (isBallLaunched) {
    return;
  }
  ballDirectionX = 0;
  ballDirectionY = -1;
  isBallLaunched = true;
}

// Meluncurkan bola kalau tombol yang ditekan adalah spasi.
function launchBallWithSpace() {
  if (key === " ") {
    launchBall();
  }
}

// Memantulkan bola dari dinding kiri, dinding kanan, dan batas bawah area skor.
function bounceOffWalls() {
  if (ballX < ballRadius) {
    ballX = ballRadius;
    ballDirectionX = -ballDirectionX;
  }
  if (ballX > width - ballRadius) {
    ballX = width - ballRadius;
    ballDirectionX = -ballDirectionX;
  }
  if (ballY < playAreaTop + ballRadius) {
    ballY = playAreaTop + ballRadius;
    ballDirectionY = -ballDirectionY;
  }
}

// Mengecek apakah bola kena paddle, termasuk jalur yang dilewati paddle sejak frame sebelumnya.
function isBallTouchingPaddle() {
  const halfWidth = paddleWidth / 2;
  const paddlePathLeft = Math.min(previousPaddleCenterX, paddleCenterX) - halfWidth;
  const paddlePathRight = Math.max(previousPaddleCenterX, paddleCenterX) + halfWidth;
  const touchesSideways =
    ballX + ballRadius > paddlePathLeft &&
    ballX - ballRadius < paddlePathRight;
  const touchesVertically =
    ballY + ballRadius > paddleY &&
    ballY - ballRadius < paddleY + paddleHeight;
  return touchesSideways && touchesVertically;
}

// Memantulkan bola ke atas dengan sudut sesuai bagian paddle yang kena, dari kiri sampai kanan.
function bounceOffPaddle() {
  const isBallFalling = ballDirectionY > 0;
  if (!isBallFalling || !isBallTouchingPaddle()) {
    return;
  }

  const distanceFromCenter = ballX - paddleCenterX;
  const hitPosition = constrain(distanceFromCenter / (paddleWidth / 2), -1, 1);
  const bounceAngle = hitPosition * maxBounceAngle;

  ballDirectionX = Math.sin(bounceAngle);
  ballDirectionY = -Math.cos(bounceAngle);
  ballY = paddleY - ballRadius;
}

// Menggerakkan bola, atau membuatnya ikut paddle kalau belum diluncurkan.
function updateBall() {
  if (isBallLaunched) {
    ballX += ballDirectionX * ballSpeed;
    ballY += ballDirectionY * ballSpeed;
    bounceOffWalls();
    bounceOffPaddle();
  } else {
    placeBallOnPaddle();
  }
  previousPaddleCenterX = paddleCenterX;
}

// Mengecek apakah bola sudah jatuh melewati bagian bawah canvas.
function hasBallFallen() {
  return ballY - ballRadius > height;
}

// Menggambar bola sebagai lingkaran putih.
function drawBall() {
  noStroke();
  fill(255);
  circle(ballX, ballY, ballRadius * 2);
}

// Mencegah halaman ikut scroll, juga selama spasi ditahan.
function preventSpaceScroll(event) {
  if (event.key === " ") {
    event.preventDefault();
  }
}

window.addEventListener("keydown", preventSpaceScroll);
