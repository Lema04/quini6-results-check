const inputs = document.querySelectorAll('.nro-input');

// 1. Autofocus: Salto automático al escribir 2 dígitos
inputs.forEach((input, index) => {
    input.addEventListener('input', (e) => {
        if (e.target.value.length >= 2 && index < inputs.length - 1) {
            inputs[index + 1].focus();
        }
    });
});

document.getElementById("compararForm").addEventListener("submit", async e => {
    e.preventDefault();
    
    // Obtener y formatear jugada
    const jugada = Array.from(inputs).map(i => i.value.padStart(2, '0'));
    
    // 2. Validación de duplicados
    if (new Set(jugada).size !== 6) {
        alert("⚠️ No puedes repetir números en tu jugada.");
        return;
    }

    const loader = document.getElementById("loading");
    const container = document.getElementById("resultados-container");
    
    // 3. Estado de carga
    loader.classList.remove("hidden");
    container.innerHTML = "";

    try {
        const res = await fetch("https://quini6-results-check.onrender.com/comparar", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ jugada })
        });
        
        const data = await res.json();
        loader.classList.add("hidden");

        data.forEach(sorteo => {
            const div = document.createElement("div");
            div.className = "sorteo-item";
            div.innerHTML = `
                <h3>${sorteo.titulo}</h3>
                <p style="font-size: 0.85rem; color: #64748b; margin-bottom: 10px;">${sorteo.cantidad_aciertos} aciertos</p>
                <div class="numeros-row">
                    ${sorteo.numeros_sorteados.map(n => `
                        <div class="bolilla ${sorteo.aciertos.includes(n) ? 'es-acierto' : ''}">${n}</div>
                    `).join('')}
                </div>
            `;
            container.appendChild(div);
        });
    } catch (err) {
        loader.innerHTML = "<p style='color:red'>Error de conexión con el backend.</p>";
    }
});

// El botón volver
document.getElementById("volver").onclick = () => window.location.href = "/";