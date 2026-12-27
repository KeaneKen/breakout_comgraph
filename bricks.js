const brickColumns = 6;
const brickRows = 5;
const brickWidth = 52;
const brickHeight = 20;
const brickGap = 4;
const firstBrickX = 14;
const firstBrickY = 81;
const pointsPerBrick = 10;
const ballPathSteps = 10;

let bricks = [];
let score = 0;
let previousBallX;
let previousBallY;

// Mengembalikan semua brick ke tempatnya dan membuat skor jadi 0.
function resetBricks() {
  bricks = [];
  score = 0;
  for (let row = 0; row < brickRows; row++) {
    for (let column = 0; column < brickColumns; column++) {
      bricks.push({
        x: firstBrickX + column * (brickWidth + brickGap),
        y: firstBrickY + row * (brickHeight + brickGap),
      });
    }
  }
}

// Mencatat posisi bola sebelum bergerak, supaya jalurnya di frame ini bisa dicek.
function rememberBallPosition() {
  previousBallX = ballX;
  previousBallY = ballY;
}

// Mengecek apakah bola di posisi x dan y menyentuh sebuah brick.
function isBallTouchingBrick(x, y, brick) {
  const touchesSideways =
    x + ballRadius > brick.x &&
    x - ballRadius < brick.x + brickWidth;
  const touchesVertically =
    y + ballRadius > brick.y &&
    y - ballRadius < brick.y + brickHeight;
  return touchesSideways && touchesVertically;
}

// Menghilangkan brick yang kena bola di posisi x dan y, menambah skor, lalu memberi tahu apakah ada yang pecah.
function breakBricksAt(x, y) {
  const remainingBricks = bricks.filter((brick) => !isBallTouchingBrick(x, y, brick));
  const brokenBrickCount = bricks.length - remainingBricks.length;
  bricks = remainingBricks;
  score += brokenBrickCount * pointsPerBrick;
  return brokenBrickCount > 0;
}

// Menelusuri jalur bola dalam langkah kecil dan memantulkannya dari brick, paling banyak sekali per arah.
function bounceOffBricks() {
  let stepX = (ballX - previousBallX) / ballPathSteps;
  let stepY = (ballY - previousBallY) / ballPathSteps;
  ballX = previousBallX;
  ballY = previousBallY;

  for (let step = 0; step < ballPathSteps; step++) {
    if (breakBricksAt(ballX + stepX, ballY)) {
      ballDirectionX = -ballDirectionX;
      stepX = 0;
    }
    ballX += stepX;

    if (breakBricksAt(ballX, ballY + stepY)) {
      ballDirectionY = -ballDirectionY;
      stepY = 0;
    }
    ballY += stepY;
  }
}

// Mengecek apakah semua brick sudah pecah.
function areAllBricksBroken() {
  return bricks.length === 0;
}

// Menggambar semua brick yang belum pecah sebagai kotak putih.
function drawBricks() {
  noStroke();
  fill(255);
  for (const brick of bricks) {
    rect(brick.x, brick.y, brickWidth, brickHeight);
  }
}
