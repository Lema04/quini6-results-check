window.addEventListener("load", async () => {
    const list = document.getElementById("resultados-list");
    const loader = document.getElementById("loading");

    try {
        const response = await fetch("https://quini6-results-check.onrender.com/sorteos");
        const data = await response.json();
        
        loader.classList.add("hidden");
        
        data.forEach(sorteo => {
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