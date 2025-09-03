/************************************************************
 * CANVAS – Objetos 2D mediante OOP
 * ----------------------------------------------------------
 * Este script crea y dibuja círculos en tres canvas:
 *  1) canvasOOP:        Un círculo centrado con texto.
 *  2) canvasRandom:     Un círculo con posición y radio aleatorios.
 *  3) canvasMultiple:   Varios círculos aleatorios.
 *
 * Se usa una clase Circle con un método draw(context) que
 * encapsula el renderizado (relleno, contorno y texto).
 ************************************************************/

/* =========================
   1) Obtención de elementos
   ========================= */
const canvasOOP = document.getElementById("canvasOOP");
const canvasRandom = document.getElementById("canvasRandom");
const canvasMultiple = document.getElementById("canvasMultiple");

/* =========================
   2) Contextos 2D de cada canvas
   - Son necesarios para dibujar (API Canvas 2D)
   ========================= */
const ctx = canvasOOP.getContext("2d");
const ctxRandom = canvasRandom.getContext("2d");
const ctxMultiple = canvasMultiple.getContext("2d");

/* =========================================================
   3) Dimensiones del canvas (en píxeles del bitmap interno)
   ---------------------------------------------------------
   Nota:
   - Los atributos width/height del elemento <canvas> definen
     el tamaño del "bitmap" de dibujo. Es preferible usar números.
   ========================================================= */
/* const window_height = window.innerHeight;
const window_width = window.innerWidth; */

canvasOOP.height = 200;   // window_height;
canvasOOP.width  = 300;   // window_width;

canvasRandom.height = 200;
canvasRandom.width  = 300;

canvasMultiple.height = 200;
canvasMultiple.width  = 300;

/* =========================================================
   4) Estilos de fondo para diferenciar cada ejemplo
   ========================================================= */
canvasOOP.style.background      = "#ff8";     // amarillo suave
canvasRandom.style.background   = "#e6f7f6";  // aqua claro
canvasMultiple.style.background = "#fcfb97";  // amarillo pálido

/* =========================================================
   5) Utilidades para mantener círculos dentro del canvas
   ========================================================= */
/**
 * Devuelve un número aleatorio en [min, max].
 */
function randInRange(min, max) {
  return Math.random() * (max - min) + min;
}

/**
 * Genera un radio que siempre cabe en el canvas.
 * - maxR se acota por la mitad del lado menor del canvas.
 */
function randomRadiusThatFits(canvas, minR = 20, maxR = 100) {
  const maxAllowed = Math.min(maxR, Math.floor(Math.min(canvas.width, canvas.height) / 2));
  const rMin = Math.min(minR, maxAllowed);
  const rMax = Math.max(rMin, maxAllowed);
  return Math.floor(randInRange(rMin, rMax));
}

/**
 * Genera una posición (x,y) tal que el círculo de 'radius' quede dentro del canvas.
 * x ∈ [radius, width - radius], y ∈ [radius, height - radius].
 */
function randomPositionInside(canvas, radius) {
  const x = randInRange(radius, canvas.width - radius);
  const y = randInRange(radius, canvas.height - radius);
  return { x, y };
}

/* =========================================================
   6) Clase Circle
   ---------------------------------------------------------
   - Encapsula la info y el renderizado de un círculo.
   ========================================================= */
/**
 * Representa un círculo con contorno, relleno y texto centrado.
 *
 * @class
 * @param {number} x           - Posición X del centro del círculo.
 * @param {number} y           - Posición Y del centro del círculo.
 * @param {number} radius      - Radio del círculo (px).
 * @param {string} color       - Color del contorno (CSS color).
 * @param {string|number} text - Texto a mostrar centrado.
 * @param {string} backcolor   - Color de relleno (CSS color).
 */
class Circle {
  constructor(x, y, radius, color, text, backcolor) {
    this.posX = x;
    this.posY = y;
    this.radius = radius;
    this.color = color;
    this.text = text;
    this.backcolor = backcolor;
  }

  /**
   * Dibuja el círculo (relleno, contorno y texto) en el contexto dado.
   * @param {CanvasRenderingContext2D} context
   */
  draw(context) {
    context.beginPath();
    context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2, false);
    // Relleno
    context.fillStyle = this.backcolor;
    context.fill();
    // Contorno
    context.lineWidth = 5;
    context.strokeStyle = this.color;
    context.stroke();
    // Texto centrado
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "bold 20px cursive";
    context.fillStyle = "white";
    context.fillText(this.text, this.posX, this.posY);
    context.closePath();
  }
}

/* =========================================================
   7) Ejemplo 1: Círculo centrado en canvasOOP
   ---------------------------------------------------------
   - Ya queda dentro por construcción (centro + radio fijo).
   ========================================================= */
let miCirculo = new Circle(
  canvasOOP.width / 2,          // centro X
  canvasOOP.height / 2,         // centro Y
  50,                           // radio
  "red",                        // contorno
  "Tec",                        // texto
  "rgb(66, 135, 245)"           // relleno
);
miCirculo.draw(ctx);

/* =========================================================
   8) Ejemplo 2: Círculo aleatorio en canvasRandom (ajustado)
   ---------------------------------------------------------
   - ✅ Radio y posición se calculan para no salirse del canvas.
   ========================================================= */
const radiusRandom = randomRadiusThatFits(canvasRandom, 30, 100); // ✅ radio que cabe
const { x: xRand, y: yRand } = randomPositionInside(canvasRandom, radiusRandom); // ✅ posición válida

let miCirculoRandom = new Circle(
  xRand,
  yRand,
  radiusRandom,
  "green",                      // contorno
  "Tec",                        // texto
  "rgb(83, 186, 52)"            // relleno
);
miCirculoRandom.draw(ctxRandom);

/* =========================================================
   9) Ejemplo 3: Varios círculos en canvasMultiple (ajustado)
   ---------------------------------------------------------
   - ✅ Cada círculo se genera con radio y posición válidos.
   - No se exige evitar solapamientos, solo estar dentro.
   ========================================================= */
let arrayCircle = [];
for (let i = 0; i < 9; i++) {
  const radius = randomRadiusThatFits(canvasMultiple, 20, 30);          // ✅ radio que cabe
  const { x, y } = randomPositionInside(canvasMultiple, radius);        // ✅ posición válida

  let miCirculoMultiple = new Circle(
    x,
    y,
    radius,
    "#9e500d",   // contorno (marrón)
    i + 1,       // texto: índice 1..5
    "#f29a4e"    // relleno (naranja suave)
  );

  arrayCircle.push(miCirculoMultiple);
  arrayCircle[i].draw(ctxMultiple);
}

/* =========================================================
   10) Notas
   ---------------------------------------------------------
   - Si quieres además EVITAR SOLAPAMIENTOS entre círculos,
     habría que comprobar distancia entre centros (d > r1 + r2)
     al generar cada nuevo círculo y reintentar si choca.
   ========================================================= */
