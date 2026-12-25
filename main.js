document.addEventListener("click", (e) => {
    const targetId = e.target.closest('button')?.id;

    if (targetId === "verResultados") window.location.href = "/resultados";
    if (targetId === "comparar") window.location.href = "/comparar";
    if (targetId === "gestionar") window.location.href = "/gestion";
    if (targetId === "verEstadisticas") window.location.href = "/estadisticas";
    if (targetId === "jugadaAleatoria") window.location.href = "/aleatoria";
});

async function verificarAvisosJugadasGuardadas() {
  const jugadas = JSON.parse(localStorage.getItem("quini6_jugadas")) || [];
  const contenedor = document.getElementById("avisos-jugadas");
  if (!contenedor || jugadas.length === 0) return;

  const avisos = [];

  for (const item of jugadas) {
    if (!Array.isArray(item.numeros) || item.numeros.length !== 6) continue;

    try {
      const res = await fetch(`${CONFIG.API_URL}/comparar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jugada: item.numeros })
      });
      if (!res.ok) continue;

      const data = await res.json();
      data.forEach((sorteo) => {
        if (sorteo.cantidad_aciertos >= 4) {
          avisos.push({
            nombre: item.nombre || item.numeros.join(" - "),
            numeros: item.numeros.join(" - "),
            titulo: sorteo.titulo,
            cantidad: sorteo.cantidad_aciertos,
            aciertos: (sorteo.aciertos || []).join(", ")
          });
        }
      });
    } catch (err) {
      console.error("Error al comprobar jugada guardada:", err);
    }
  }

  if (avisos.length === 0) return;

  contenedor.innerHTML = `
    <div style="background:#fef3c7; border:2px solid #f59e0b; color:#78350f; padding:14px; border-radius:14px; margin-bottom:16px;">
      <strong>🎉 ¡Aviso en tus jugadas guardadas!</strong>
      <ul style="margin:8px 0 0 18px; padding:0;">
        ${avisos
          .map(
            (a) =>
              `<li><strong>${a.nombre}</strong> (${a.numeros}) → <strong>${a.cantidad} aciertos</strong> en <em>${a.titulo}</em>${a.aciertos ? ` (${a.aciertos})` : ""}</li>`
          )
          .join("")}
      </ul>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", verificarAvisosJugadasGuardadas);