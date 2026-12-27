let level = 1;

function drawHudText(message, x, y, size) {
  noStroke();
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(size);
  text(message, x, y);
}

function drawHeart(x, y) {
  circle(x - 3.5, y - 3, 9);
  circle(x + 3.5, y - 3, 9);
  triangle(x - 7, y, x + 7, y, x, y + 7);
}

function drawLives() {
  noStroke();
  for (let i = 0; i < startingLives; i++) {
    if (i < lives) {
      fill(255);
    } else {
      fill(80);
    }
    drawHeart(95 + i * 20, 44);
  }
}

function drawHud() {
  drawHudText("Skor", 40, 20, 16);
  drawHudText(score, 40, 44, 20);

  drawHudText("Nyawa", 115, 20, 16);
  drawLives();

  drawHudText("Level", 190, 20, 16);
  drawHudText(level, 190, 44, 20);

  stroke(100);
  line(0, 64, width, 64);
}
