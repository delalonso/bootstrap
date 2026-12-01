// Delfina Alonso - Brenda Baños - COM3
// link del enlace al video explicativo de Delfina: https://youtu.be/_HI1rxm9Vnw?si=9fTyiiqyX0sHbpCq ( Brenda defiende el tp anoto el profe)
// (el diagrama de flujo esta subido en la carpeta data)
let fondo;
let torta;
let objJuego;
let objInstrucciones;
let estado = "instrucciones";
let tortaGanador;
let tortaPerdedor;
let sonidocorrecto;
let sonidoincorrecto;
function setup() {
  createCanvas(800, 400);

fondo = loadImage("data/fondo.jpg");
  torta = loadImage("data/torta.png");
  objJuego = new Juego(torta);
  objInstrucciones = new  Instrucciones(); 
 tortaGanador = loadImage("data/torta_ganador.png");
  tortaPerdedor = loadImage("data/torta_perdedor.png");
}   

function draw() {
  background(fondo);

  if (estado == "instrucciones") {
    objInstrucciones.dibujar();
 }

  if (estado == "juego") {
    objJuego.dibujar();

    if (objJuego.vidas <= 0) {
      estado = "perdiste";
    } else if (objJuego.puntos >= 10) {
      estado = "ganaste";
    }
  }

  if (estado == "ganaste") {
    pantallaGanaste();
  }

  if (estado == "perdiste") {
    pantallaPerdiste();
  }

  if (estado == "creditos") {
    pantallaCreditos();
  }
}
function mousePressed() {

  if (estado == "instrucciones") {
    if (dist(mouseX, mouseY, 345, 265) < 100) {
      userStartAudio();
      estado = "juego";
    }

  } else if (estado == "ganaste" || estado == "perdiste") {

    if (mouseX > 300 && mouseX < 500 &&
        mouseY > 305 && mouseY < 340) {
      estado = "creditos";
    }
  } else if (estado == "creditos") {

    if (mouseX > 300 && mouseX < 500 &&
        mouseY > 305 && mouseY < 340) {
      objJuego.reiniciar();
      estado = "instrucciones";
    }
  }
}
function pantallaGanaste() {
  background(fondo);
  image(tortaGanador, 250, 100, 300, 220);

  fill("#865139");
  textSize(40);
  textAlign(CENTER);
  text("¡GANASTE!", 400, 65);

  textSize(20);
  text("Tu pastel quedo genial!", 400, 360);

  fill(255);
  rect(300, 305, 200, 35);

  fill("#865139");
  textSize(16);
  textAlign(CENTER);
  text("VER CRÉDITOS", 400, 325);
}
function pantallaPerdiste() {
  background(fondo);
  image(tortaPerdedor, 250, 100, 300, 220);

  fill("#865139");
  textSize(40);
  textAlign(CENTER);
  text("¡PERDISTE!", 400, 65);

  textSize(20);
  text("¡Tu pastel es un desastre!", 400, 360);

  fill(255);
  rect(300, 305, 200, 35);
  fill("#865139");
  textSize(16);
  textAlign(CENTER);
  text("VER CRÉDITOS", 400, 325);
}

function pantallaCreditos() {
  background(fondo);

  fill("#865139");
  textSize(35);
  textAlign(CENTER);
  text("CRÉDITOS", 400, 90);

  textSize(20);
  text("Delfina Alonso - Brenda Baños", 400, 160);
  text("Comisión 3", 400, 190);
  textSize(20);
  text("VOLVER A JUGAR", 400, 320);
}

function preload() {
  sonidocorrecto = loadSound("data/sonidocorrecto.mpeg");
  sonidoincorrecto = loadSound("data/sonidoincorrecto.mpeg");
}
