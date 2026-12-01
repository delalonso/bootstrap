class Instrucciones {

  dibujar() {
    fill(255);
    rect(15, 40, 770, 190);

    textAlign(CENTER);
    fill("#865139");

    textFont("Arial");
    textSize(25);
    text("¡Prepara el pastel perfecto!", 400, 75);

    fill(0);
    textSize(18);
    text("Atrapa los ingredientes correctos hasta llegar a 10 puntos", 400, 115);
    text("empezas con 4 vidas", 400, 140);
    text("si atrapas un ingrediente incorrecto, perdes 1 punto y 1 vida", 400, 165);
    text("pero, si dejas caer un ingrediente, no perdes nada", 400, 190);
    text("la torta se mueve con las flechas izquierda y derecha", 400, 215);

    fill("#865139");
    textSize(21);
    text("INICIAR JUEGO", 400, 310);
  }
}
