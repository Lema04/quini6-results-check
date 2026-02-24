window.addEventListener("load", async () => {
    const list = document.getElementById("resultados-list");
    const loader = document.getElementById("loading");

    try {
        const response = await fetch("/api/sorteos");
        const data = await response.json();
        console.log(data);
        
        loader.classList.add("hidden");
        
        console.log(data.fecha);
        console.log(data.resultados);
        const fecha = data.fecha || "Fecha no disponible";
        const resultados = data.resultados || [];

        const textoFecha = document.getElementsByTagName("h2")[0];
        textoFecha.textContent = `Resultados del ${fecha}`;

        resultados.forEach(sorteo => {
            const card = document.createElement("div");
            card.className = "sorteo-card";
            card.innerHTML = `
                <h3>${sorteo.titulo}</h3>
                <div class="row">
                    ${sorteo.numeros.map(n => `<div class="bolilla">${n}</div>`).join('')}
                </div>
            `;
            list.appendChild(card);
        });
    } catch (error) {
        loader.innerHTML = "<p>Error al obtener resultados.</p>";
    }
});

// El botón volver
document.getElementById("volver").onclick = () => window.location.href = "/";