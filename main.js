document.addEventListener("click", (e) => {
    const targetId = e.target.closest('button')?.id;

    if (targetId === "verResultados") window.location.href = "/resultados";
    if (targetId === "comparar") window.location.href = "/comparar";
    if (targetId === "gestionar") window.location.href = "/gestion";
    if (targetId === "verEstadisticas") window.location.href = "/estadisticas";
    if (targetId === "jugadaAleatoria") window.location.href = "/aleatoria";
});