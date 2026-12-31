const $ = (id) => document.getElementById(id);

const frases = ["Hola mi ñellen", "hoy es nuestro aniversario",
  "y estoy muy feliz de que sea asi", "te amo mas que a nadie Hellen"];

// En el orden en que se van rompiendo
const recuerdos = [
  ["caballero.mp4", "Estoy muy orgulloso por lo fuerte que has sido en todo el año, has tenido momento muy difíciles, sin embargo no te has rendido, has seguido adelante y eso me parece increíble no tienes idea de lo fuerte e increíble que eres, nunca conoceré a una mujer tan asombrosa en mi vida, siempre soñe con una mujer como tu, te amo mi papita poderosa"],
  ["ojon.png", "tuvimos momentos muy divertidos en el transcurso de un año, y tal vez se te hayan olvidado, pero para eso estoy yo, para recordártelo, ame ese dia porque te reíste como una loloca cuando viste lo bugueado que estaba, yo mientras me enamoraba mas de ti al escucharte reir"],
  ["cabbit.png", "amo muchísimo compartir contigo, este dia buscamos la pet kappakid para poder hacer macth y me parecio un hermoso gesto, después te pusiste papita apostadora y compraste puros sobres JAJAJAJJAJAJAJ, eres bien tierna y te amo tal cual como eres mi niña"],
  ["muejeje.mp4", "te confesare un secreto, me gusta cuando duermes porque puedo aprovechar para tomarte fotos, acariciarte y darte muchos picos, incluso una vez jugué a darte un pico por cada vez que te movias, no tienes idea de cuantos picos te di ese dia, pero fue cuando apenas habíamos comenzado a mimir juntos, pero sigo amando dormir contigo."],
  ["ferret.png", "este dia estaba muy emocionado, demore un poquito en conseguirlos porque apenas había comenzado a jugar de verdad para conseguir algo con mi propio esfuerzo y no comprado, ese dia te lo dije contento que te unieras porque si quería que lo vieras, nos vemos bien wuapos poderosos, verdad amor?"],
  ["leer2.mp4", "esta eres tu ahorita leyendo mi regalo y dándote cuenta que no aparto la mirada de ti, te amo mi cotita petiota, eres un gatito mua"],
  ["dudu y bubu.png", "ame este dia porque no me cargaba y no tenia ni idea en que juego me habias dicho para unirme, apenas me cargo me empecé a reir porque si estaba bien tierno y lindo, me gusto mucho que me hayas invitado a jugar ese dia, nos divertimos también mucho, cada minuto a tu lado es muy hermoso"],
  ["abrazoyin.mp4", "Hellen amo cada minuto a tu lado y eso no ha cambiado ya en un año de relación, amo muchísimo aun estar a tu lado y estoy seguro que nunca cambiara eso, me gustas muchísimo y te amo mas que nunca, eres la razón por la que me esfuerzo tanto, porque quiero verte feliz, porque si tu eres feliz, yo lo soy aun mas"],
  ["bulldog.png", "asi como me haces feliz yo quiero hacerte feliz, no quiero dejarte nunca sola, ya pasaste mucho tiempo solita, por eso me comprometo en siempre estar contigo en las buenas y las no tan buenas, porque momentos malos a tu lado nunca exisitiran, te amo muchísimo"],
  ["boda.jpg", "por eso quiero casarme contigo, estoy 100 seguro de que quiero estar para toda la vida contigo, nunca me arrepentiré de haber vivido tantas primeras veces a tu lado, te amo y siempre te amare mi ñellen."]
];

/* ---------- Video sin fondo verde ---------- */
let detener = () => {};

// Busca dónde termina el marco negro del video
function buscarRecorte(video) {
  const c = document.createElement("canvas");
  const w = c.width = video.videoWidth, h = c.height = video.videoHeight;
  const x = c.getContext("2d");
  x.drawImage(video, 0, 0);
  const p = x.getImageData(0, 0, w, h).data;
  let izq = w, der = 0, arr = h, aba = 0;
  for (let j = 0; j < h; j += 3) {
    for (let i = 0; i < w; i += 3) {
      const k = (j * w + i) * 4;
      if (p[k + 1] > 90 && p[k + 1] > Math.max(p[k], p[k + 2]) + 40) { // verde
        izq = Math.min(izq, i); der = Math.max(der, i);
        arr = Math.min(arr, j); aba = Math.max(aba, j);
      }
    }
  }
  if (der - izq < 20 || aba - arr < 20) return null;
  return [izq + 3, arr + 3, der - izq - 6, aba - arr - 6];
}

function videoSinVerde(archivo, contenedor, silencio = false) {
  const video = document.createElement("video");
  const lienzo = document.createElement("canvas");
  const ctx = lienzo.getContext("2d", { willReadFrequently: true });
  video.src = "img/" + archivo;
  video.loop = true;
  video.muted = silencio;
  let recorte = null;
  video.playsInline = true;
  video.className = "fuente";
  lienzo.className = "sin-fondo";
  contenedor.append(lienzo, video);
  video.play().catch(() => { video.muted = true; video.play(); });

  let activo = true;
  function dibujar() {
    if (!activo) return;
    if (video.readyState >= 2) {
      try {
        if (!recorte) recorte = buscarRecorte(video);
        const [sx, sy, sw, sh] = recorte || [0, 0, video.videoWidth, video.videoHeight];
        const escala = Math.min(1, 480 / sw);
        const w = Math.round(sw * escala), h = Math.round(sh * escala);
        if (lienzo.width !== w || lienzo.height !== h) { lienzo.width = w; lienzo.height = h; }
        ctx.drawImage(video, sx, sy, sw, sh, 0, 0, w, h);
        const cuadro = ctx.getImageData(0, 0, w, h);
        const p = cuadro.data;
        for (let i = 0; i < p.length; i += 4) {
          const base = Math.max(p[i], p[i + 2]);
          const verde = p[i + 1] - base;       // cuánto domina el verde
          if (verde > 20) {
            p[i + 3] = Math.max(0, 255 - (verde - 20) * 6);
            p[i + 1] = base;                   // quita el borde verdoso
          }
        }
        ctx.putImageData(cuadro, 0, 0);
      } catch (e) {
        // Pasa al abrir con doble clic: usa Live Server
        console.warn("Abre la página con Live Server para quitar el verde");
        activo = false;
        lienzo.remove();
        video.className = "respaldo";
        return;
      }
    }
    requestAnimationFrame(dibujar);
  }
  dibujar();

  return () => { activo = false; video.pause(); contenedor.innerHTML = ""; };
}

/* ---------- Efectos ---------- */
function lluvia(cantidad) {
  if (!window.confetti) return;
  const formas = ["♥", "★"].map((t) => confetti.shapeFromText({ text: t, scalar: 2, color: "#ff3d7f" }));
  confetti({ particleCount: cantidad, spread: 100, scalar: 2, shapes: formas, zIndex: 20, origin: { y: 0.6 } });
}

document.querySelectorAll(".fuego").forEach((fuego) => {
  const esBase = fuego.classList.contains("base");
  for (let i = 0; i < (esBase ? 90 : 45); i++) {
    const llama = document.createElement("span");
    llama.style.left = esBase ? (Math.random() * 100 - 50) + "vw" : (Math.random() * 36 - 18) + "vmin";
    llama.style.setProperty("--t", (6 + Math.random() * (esBase ? 6 : 10)) + "vmin");
    llama.style.setProperty("--d", (0.7 + Math.random() * 0.8) + "s");
    llama.style.animationDelay = -Math.random() * 1.5 + "s";
    fuego.append(llama);
  }
});

for (let i = 0; i < 30; i++) {
  const s = document.createElement("span");
  s.textContent = i % 2 ? "★" : "♥";
  s.style.left = Math.random() * 100 + "vw";
  s.style.fontSize = 1 + Math.random() * 2 + "rem";
  s.style.animationDuration = 4 + Math.random() * 5 + "s";
  s.style.animationDelay = -Math.random() * 8 + "s";
  $("flotantes").append(s);
}

function mostrar(id) {
  document.querySelectorAll(".pantalla").forEach((s) => s.classList.toggle("activa", s.id === id));
}

/* ---------- Inicio y baile ---------- */
let paso = 0;
$("intro").addEventListener("click", () => {
  paso++;
  if (paso < frases.length) {
    const frase = $("frase");
    frase.textContent = frases[paso];
    frase.classList.remove("entra");
    void frase.offsetWidth; // reinicia la animación
    frase.classList.add("entra");
    lluvia(15);
  } else {
    mostrar("baile");
    const gatos = [
      videoSinVerde("bailecat.mp4", $("gato")),
      videoSinVerde("catbailando.mp4", $("gatoIzq"), true),
      videoSinVerde("panzon.mp4", $("gatoDer"), true)
    ];
    detener = () => gatos.forEach((parar) => parar());
  }
});

$("baile").addEventListener("click", () => {
  detener();
  mostrar("regalo");
});

/* ---------- Regalo en 10 pedazos ---------- */
// Cortes irregulares: altura izquierda, centro y derecha
const L = [0, 23, 38, 63, 78, 100], M = [0, 17, 43, 57, 83, 100];
const R = [0, 21, 39, 61, 80, 100], X = [50, 42, 57, 44, 58, 50];
const formas = [];
for (let i = 0; i < 5; i++) {
  formas.push(`0 ${L[i]}%, ${X[i]}% ${M[i]}%, ${X[i + 1]}% ${M[i + 1]}%, 0 ${L[i + 1]}%`);
  formas.push(`${X[i]}% ${M[i]}%, 100% ${R[i]}%, 100% ${R[i + 1]}%, ${X[i + 1]}% ${M[i + 1]}%`);
}
const piezas = formas.map((forma, i) => {
  const pieza = document.createElement("span");
  pieza.className = "pieza";
  pieza.style.clipPath = `polygon(${forma})`;
  pieza.style.setProperty("--x", (i % 2 ? 30 : -30) + "vw");
  pieza.style.setProperty("--g", (i % 2 ? 160 : -160) + "deg");
  $("piezas").append(pieza);
  return pieza;
});

let abiertos = 0, ocupado = false;
const contar = () => {
  const faltan = recuerdos.length - abiertos;
  $("contador").textContent = faltan ? `toca el regalo ♥ faltan ${faltan}` : "toca el listón ★";
};
contar();

$("piezas").addEventListener("click", () => {
  if (ocupado || abiertos >= recuerdos.length) return;
  ocupado = true;
  const [archivo, texto] = recuerdos[abiertos];
  piezas[abiertos].classList.add("cae");
  lluvia(30);
  setTimeout(() => {
    $("texto").textContent = texto;
    $("modal").classList.add("activa");
    document.querySelector(".tarjeta").scrollTop = 0;
    if (archivo.endsWith(".mp4")) {
      detener = videoSinVerde(archivo, $("media"));
    } else {
      $("media").innerHTML = `<img src="img/${archivo}" alt="Nuestro recuerdo">`;
      detener = () => { $("media").innerHTML = ""; };
    }
  }, 800);
});

$("cerrar").addEventListener("click", () => {
  detener();
  $("modal").classList.remove("activa");
  abiertos++;
  ocupado = false;
  contar();
  if (abiertos === recuerdos.length) $("caja").classList.add("vacia");
});

$("liston").addEventListener("click", () => {
  if (abiertos < recuerdos.length) return;
  mostrar("final");
  lluvia(120);
  setInterval(() => lluvia(12), 2500);
});

/* ---------- Juego: ¿cuánto recuerdas? ---------- */
// [pregunta, opciones, posición de la correcta (empieza en 0)]
const preguntas = [
  ["¿Qué pet buscamos para hacer match?", ["Ferret", "Kappakid", "Bulldog"], 1],
  ["Cuando te pusiste papita apostadora, ¿qué compraste?", ["Puros sobres", "Puras pociones", "Puros juguetes"], 0],
  ["¿Qué me gusta hacer cuando duermes?", ["Hacerte cosquillas", "Despertarte", "Darte muchos picos"], 2],
  ["¿Cuánto falta para vernos?", ["Un mes", "Un año", "Cinco años"], 1],
  ["¿Cuánto te amo?", ["Poquito", "Bastante", "Más que a nadie"], 2]
];
let actual = 0, esperando = false;

function preguntar() {
  $("aviso").textContent = "";
  $("opciones").innerHTML = "";
  if (actual === preguntas.length) {
    $("pregunta").textContent = "¡Ganaste, mi ñellen! ♥";
    $("aviso").textContent = "Tu premio: muchas icas crepas★";
    lluvia(150);
    return;
  }
  const [texto, opciones, correcta] = preguntas[actual];
  $("pregunta").textContent = texto;
  opciones.forEach((opcion, i) => {
    const b = document.createElement("button");
    b.className = "boton";
    b.textContent = opcion;
    b.onclick = () => {
      if (esperando) return;
      if (i !== correcta) { $("aviso").textContent = "casi, intenta otra vez ♥"; return; }
      esperando = true;
      $("aviso").textContent = "¡Correcto! ★";
      lluvia(30);
      setTimeout(() => { actual++; esperando = false; preguntar(); }, 900);
    };
    $("opciones").append(b);
  });
}

$("jugar").addEventListener("click", () => {
  if (actual === preguntas.length) actual = 0;
  preguntar();
  $("juego").classList.add("activa");
});
$("salir").addEventListener("click", () => $("juego").classList.remove("activa"));