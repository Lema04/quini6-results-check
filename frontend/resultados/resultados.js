const obtenerResultados = async () => {
    const resultados = await fetch("http://localhost:8000/sorteos");
    return resultados.json();
}

window.addEventListener("load", async () => {
    try {
        const resultados = await obtenerResultados();
        
        const resultadosDiv = document.getElementById("resultados");

        const resTitle = document.getElementById("resultados-title");
        resTitle.textContent = "Resultados del último sorteo";

        for (sorteo of resultados) {
            const sorteoDiv = document.createElement("div");
            sorteoDiv.className = "sorteo";
            sorteoDiv.innerHTML = `<h3>${sorteo.titulo}</h3>`;
            const nrosDiv = document.createElement("div");
            nrosDiv.className = "numeros";
            for (nro of sorteo.numeros) {
                const nroDiv = document.createElement("div");
                nroDiv.className = "nro";
                nroDiv.textContent = nro;
                nrosDiv.appendChild(nroDiv);
            }
            sorteoDiv.appendChild(nrosDiv);
            resultadosDiv.appendChild(sorteoDiv);
        }
    } catch (error) {
        console.error("Error al obtener los resultados: ", error);
    }
});

addEventListener("click", e => {
    if (e.target.tagName === "BUTTON" && e.target.id === "volver") {
        window.location.href = "../main/main.html";
    }
});