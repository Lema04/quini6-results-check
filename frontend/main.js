const obtenerResultados = async () => {
    const resultados = await fetch("http://localhost:8000/sorteos");
    return resultados.json();
}

addEventListener("click", async e => {
    if (e.target.tagName === "BUTTON" && e.target.textContent === "Ver Resultados") {
        try {
        const resultados = await obtenerResultados();

        const btnComparar = document.getElementById("comparar");
        btnComparar.hidden = true;
        const btnResultados = document.getElementById("verResultados");
        btnResultados.hidden = true;

        const resultadosDiv = document.getElementById("resultados");
        resultadosDiv.innerHTML = `<h2>Resultados del ultimo sorteo</h2>`
        for (sorteo of resultados) {
            const sorteoDiv = document.createElement("div");
            sorteoDiv.className = "sorteo";
            sorteoDiv.innerHTML = `<h3>Sorteo ${sorteo.titulo}</h3>`;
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

        const btnVolver = document.createElement("button");
        btnVolver.textContent = "Volver";
        btnVolver.id = "volver";
        resultadosDiv.appendChild(btnVolver);
    } catch (error) {
        console.error("Error al obtener los resultados:", error);
    }
}
});

addEventListener("click", e => {
    if (e.target.tagName === "BUTTON" && e.target.id === "volver") {
        const btnComparar = document.getElementById("comparar");
        btnComparar.hidden = false;
        const btnResultados = document.getElementById("verResultados");
        btnResultados.hidden = false;
        const resultadosDiv = document.getElementById("resultados");
        resultadosDiv.innerHTML = "";
    }
});