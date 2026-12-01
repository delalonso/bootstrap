class Juego {
  constructor(imagentorta) {
    this.ingredientesCorrectos = [];
    this.ingredientesIncorrectos = [];

    this.vidas = 4;
    this.corazon = loadImage("data/corazon.png");

    this.torta = new Torta(imagentorta);

    this.puntos = 0;

    for (let i = 0; i < 4; i++) {
      let imagen = loadImage("data/correcto" + i + ".png");
      this.ingredientesCorrectos[i] = new Ingrediente(imagen, true);
    }

    for (let i = 0; i < 4; i++) {
      let imagen = loadImage("data/incorrecto" + i + ".png");
      this.ingredientesIncorrectos[i] = new Ingrediente(imagen, false);
    }
  }

  dibujarVidas() {
    for (let i = 0; i < this.vidas; i++) {
      image(this.corazon, 240 + i * 70, 10,150,70);
    }
  }

  dibujar() {
    this.torta.mover();
    this.torta.dibujar();

    for (let i = 0; i < 4; i++) {
      this.ingredientesCorrectos[i].caidaingredientes();

      if (this.ingredientesCorrectos[i].tocaTorta(this.torta)) {
  this.puntos++;
  sonidocorrecto.play();
  this.ingredientesCorrectos[i].reiniciar();
}

      this.ingredientesCorrectos[i].dibujar();
    }

    for (let i = 0; i < 4; i++) {
      this.ingredientesIncorrectos[i].caidaingredientes();

     if (this.ingredientesIncorrectos[i].tocaTorta(this.torta)) {
  this.puntos--;
  this.vidas--;
  sonidoincorrecto.play();
  this.ingredientesIncorrectos[i].reiniciar();
}

      this.ingredientesIncorrectos[i].dibujar();
    }

    fill(255);
    textSize(20);
    text("Puntos: " + this.puntos, 30, 35);

    this.dibujarVidas();
  }
  reiniciar() {
    this.puntos = 0;
    this.vidas = 4;

    this.torta.posX = 300;
    this.torta.posY = 195;

    for (let i = 0; i < 4; i++) {
      this.ingredientesCorrectos[i].reiniciar();
      this.ingredientesIncorrectos[i].reiniciar();
    }
  }
}
