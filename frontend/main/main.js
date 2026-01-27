addEventListener("click", e => {
    if (e.target.tagName === "BUTTON" && e.target.id === "verResultados") {
        window.location.href = "../resultados/resultados.html";
    }

    if (e.target.tagName === "BUTTON" && e.target.id === "comparar") {
        window.location.href = "../comparar/comparar.html";
    }
});