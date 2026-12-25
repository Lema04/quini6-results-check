document.addEventListener("click", (e) => {
    const targetId = e.target.closest('button')?.id;

    if (targetId === "verResultados") window.location.href = "/resultados";
    if (targetId === "comparar") window.location.href = "/comparar";
    if (targetId === "gestionar") window.location.href = "/gestion";
    if (targetId === "verEstadisticas") window.location.href = "/estadisticas";
    if (targetId === "jugadaAleatoria") window.location.href = "/aleatoria";
});

async function verificarAvisosEnMenuPrincipal() {
  const claveStorage = "quini6_jugadas";
  const jugadas = JSON.parse(localStorage.getItem(claveStorage)) || [];
  const contenedor = document.getElementById("avisos-jugadas");

  if (!contenedor || !Array.isArray(jugadas) || jugadas.length === 0) return;

  try {
    const res = await fetch(`${CONFIG.API_URL}/comparar`);
    if (!res.ok) return;

    const data = await res.json();
    const resultadosSorteo = Array.isArray(data) ? data : (data.resultados || []);
    if (!resultadosSorteo.length) return;

    const avisos = [];

    jugadas.forEach((item) => {
      const numsJugada = Array.isArray(item?.numeros) ? item.numeros : [];
      if (numsJugada.length !== 6) return;

      const etiqueta = item.nombre
        ? `${item.nombre} (${numsJugada.join(" - ")})`
        : numsJugada.join(" - ");

      const setJugada = new Set(numsJugada.map((n) => String(n).padStart(2, "0")));

      resultadosSorteo.forEach((mod) => {
        const numsSorteados = (mod.numeros || mod.numeros_sorteados || []).map((n) =>
          String(n).padStart(2, "0")
        );
        const aciertos = numsSorteados.filter((n) => setJugada.has(n));

        if (aciertos.length >= 4) {
          avisos.push({
            etiqueta,
            modalidad: mod.titulo || mod.modalidad || "Modalidad",
            cantidad: aciertos.length,
            numeros: aciertos.join(", ")
          });
        }
      });
    });

    if (!avisos.length) return;

    contenedor.innerHTML = `
      <div style="background:#fef3c7; border:2px solid #f59e0b; color:#78350f; padding:14px; border-radius:14px; margin-bottom:16px;">
        <strong>🎉 ¡Aviso en tus jugadas guardadas!</strong>
        <ul style="margin:8px 0 0 18px; padding:0;">
          ${avisos
            .map(
              (a) =>
                `<li><strong>${a.etiqueta}</strong> → <strong>${a.cantidad} aciertos</strong> en <em>${a.modalidad}</em> (${a.numeros})</li>`
            )
            .join("")}
        </ul>
      </div>
    `;
  } catch (err) {
    console.error("Error al verificar avisos de jugadas guardadas:", err);
  }
}

document.addEventListener("DOMContentLoaded", verificarAvisosEnMenuPrincipal);