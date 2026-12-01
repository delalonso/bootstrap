class Ingrediente {
  constructor(imagenes, correcto) {
    this.posX = random(50, 700);
    this.posY = random(-600, -100);
    this.imagenes = imagenes;
    this.correcto = correcto;
  }

  caidaingredientes() {
    this.posY += 3;

    if (this.posY > 400) {
      this.posY = -200;
      this.posX = random(50, 700);
    }
  }

  tocaTorta(torta) {
    return (
      this.posX + 80 > torta.posX + 30 &&
      this.posX < torta.posX + 130 &&
      this.posY + 60 > torta.posY + 20 &&
      this.posY < torta.posY + 80
    );
  }

  reiniciar() {
    this.posY = random(-600, -100);
    this.posX = random(50, 700);
  }

  dibujar() {
    if (this.imagenes.width > 0) {
      image(this.imagenes, this.posX, this.posY, 80, 60);
    }
  }
}
