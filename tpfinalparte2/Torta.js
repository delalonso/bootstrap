   class Torta {
  constructor(img) {
    this.posX = 300;
    this.posY = 195;
    this.vida = 4;
    this.imagen = img; 
  }

  mover() {
  if (keyIsDown(LEFT_ARROW) && this.posX > 50) {
    this.posX -= 5;
  }

  if (keyIsDown(RIGHT_ARROW) && this.posX < 510) {
    this.posX += 5;
  }
}

dibujar() {
  image(this.imagen, this.posX, this.posY, 180, 120);
} 
}
