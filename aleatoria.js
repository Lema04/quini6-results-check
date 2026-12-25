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

  const claveStorage = "jugadasGuardadas"; // Ajusta aquí si usas otro nombre en tu app
  const guardadas = JSON.parse(localStorage.getItem(claveStorage) || "[]");

  const jugadaStr = jugadaActual.join("-");
  const yaExiste = guardadas.some((item) =>
    Array.isArray(item) ? item.join("-") === jugadaStr : item.jugada?.join("-") === jugadaStr
  );

  const estado = document.getElementById("estado-guardado");
  if (yaExiste) {
    estado.textContent = "⚠️ Esta jugada ya está guardada.";
    return;
  }

  guardadas.push({
    id: Date.now(),
    jugada: [...jugadaActual],
    fechaCreacion: new Date().toISOString()
  });

  localStorage.setItem(claveStorage, JSON.stringify(guardadas));
  estado.textContent = `✅ Jugada guardada: ${jugadaActual.join(" - ")}`;
}

document.getElementById("btn-regenerar").addEventListener("click", renderizarJugada);
document.getElementById("btn-guardar-aleatoria").addEventListener("click", guardarJugadaActual);
window.addEventListener("DOMContentLoaded", renderizarJugada);