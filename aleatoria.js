let jugadaActual = [];

function crearJugadaAleatoria() {
  const elegidos = new Set();
  while (elegidos.size < 6) {
    const n = Math.floor(Math.random() * 46); // 0 a 45
    elegidos.add(n.toString().padStart(2, "0"));
  }
  return Array.from(elegidos).sort((a, b) => Number(a) - Number(b));
}

function renderizarJugada() {
  jugadaActual = crearJugadaAleatoria();
  const grid = document.getElementById("jugada-aleatoria-grid");
  const estado = document.getElementById("estado-guardado");
  estado.textContent = "";

  grid.innerHTML = jugadaActual
    .map((num) => `<div class="bolilla">${num}</div>`)
    .join("");
}

function guardarJugadaActual() {
  if (jugadaActual.length !== 6) return;

  const claveStorage = "quini6_jugadas";
  let jugadas = JSON.parse(localStorage.getItem(claveStorage)) || [];

  const jugadaStr = jugadaActual.join("-");
  const yaExiste = jugadas.some((j) =>
    Array.isArray(j.numeros) && j.numeros.join("-") === jugadaStr
  );

  const estado = document.getElementById("estado-guardado");
  if (yaExiste) {
    estado.textContent = "⚠️ Esta jugada ya está guardada.";
    return;
  }

  const entrada = prompt("Nombre para esta jugada (ej: Aleatoria):");
  if (entrada === null) return; // Si cancela el prompt

  const nombre = entrada.trim() || `Aleatoria (${jugadaStr})`;

  jugadas.push({
    id: Date.now(),
    nombre,
    numeros: [...jugadaActual]
  });

  localStorage.setItem(claveStorage, JSON.stringify(jugadas));
  estado.textContent = `✅ Guardada como "${nombre}" (${jugadaActual.join(" - ")})`;
}

document.getElementById("btn-regenerar").addEventListener("click", renderizarJugada);
document.getElementById("btn-guardar-aleatoria").addEventListener("click", guardarJugadaActual);
window.addEventListener("DOMContentLoaded", renderizarJugada);