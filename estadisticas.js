async function cargarStats() {
    const [columna, sentido] = document.getElementById("select-orden").value.split("-");
    const container = document.getElementById("stats-grid");
    const loader = document.getElementById("loading");
    
    loader.classList.remove("hidden");
    container.innerHTML = "";

    try {
        const res = await fetch(`${CONFIG.API_URL}/estadisticas/frecuentes?columna=${columna}&sentido=${sentido}`);
        const data = await res.json();
        
        loader.classList.add("hidden");
        data.forEach(item => {
            const div = document.createElement("div");
            div.className = "stat-item";
            div.innerHTML = `
                <div class="bolilla">${item.numero}</div>
                <div class="bar-container">
                    <div class="bar" style="width: ${item.apariciones}%"></div>
                    <span>${item.apariciones} veces</span>
                </div>
            `;
            container.appendChild(div);
        });
    } catch (e) {
        loader.innerHTML = "Error al cargar datos.";
    }
}

document.getElementById("select-orden").onchange = cargarStats;
window.onload = cargarStats;