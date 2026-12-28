const buttonX = 80;
const buttonWidth = 200;
const buttonHeight = 48;
const startButtonY = 227;
const playAgainButtonY = 394;

let currentScreen = "start";

// Menulis teks putih di tengah canvas.
function drawCenteredText(message, y, size) {
  noStroke();
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(size);
  text(message, width / 2, y);
}

// Menggambar tombol dengan tulisan di tengahnya.
function drawButton(label, y) {
  noFill();
  stroke(255);
  rect(buttonX, y, buttonWidth, buttonHeight, 12);
  drawCenteredText(label, y + buttonHeight / 2, 20);
}

// Mengecek apakah mouse ada di atas tombol.
function isMouseOnButton(y) {
  return (
    mouseX >= buttonX &&
    mouseX <= buttonX + buttonWidth &&
    mouseY >= y &&
    mouseY <= y + buttonHeight
  );
}

// Menampilkan layar mulai dan cara main.
function drawStartScreen() {
  drawCenteredText("BREAKOUT", 74, 40);

  for (let i = 0; i < 4; i++) {
    rect(94 + i * 44, 115, 40, 14);
  }
  circle(180, 160, 12);
  rect(150, 185, 60, 8);

  drawButton("Main", startButtonY);

  drawCenteredText("Cara main", 325, 20);
  drawCenteredText("Geser mouse: gerakkan paddle", 360, 16);
  drawCenteredText("Klik / spasi: luncurkan bola", 388, 16);
}

// Menampilkan judul, skor akhir, dan tombol main lagi.
function drawEndScreen(title) {
  drawCenteredText(title, 217, 36);
  stroke(255);
  line(80, 255, 280, 255);
  drawCenteredText("Skor akhir", 290, 18);
  drawCenteredText(score, 335, 40);
  drawButton("Main lagi", playAgainButtonY);
}

// Menampilkan layar menang.
function drawWinScreen() {
  drawEndScreen("Kamu menang!");
}

// Menampilkan layar game over.
function drawGameOverScreen() {
  drawEndScreen("Game Over");
}
