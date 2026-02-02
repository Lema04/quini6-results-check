document.addEventListener("click", e => {
    if (e.target.id === "verResultados") {
        window.location.href = "../resultados/resultados.html";
    }
    if (e.target.id === "comparar") {
        window.location.href = "../comparar/comparar.html";
    }
});