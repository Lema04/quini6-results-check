const inputs = document.querySelectorAll('.nro-input');
const selectFav = document.getElementById("jugadas-select");

// 1. Lógica de Favoritos (Cargar y Llenar)
function actualizarSelector() {
    const jugadas = JSON.parse(localStorage.getItem("quini6_jugadas")) || [];
    const contenedor = document.getElementById("selector-favoritos");
    if (jugadas.length > 0) {
        contenedor.classList.remove("hidden");
        selectFav.innerHTML = '<option value="">-- Usar una guardada --</option>' + 
            jugadas.map(j => `<option value="${j.id}">${j.nombre}</option>`).join("");
    } else {
        contenedor.classList.add("hidden");
    }
}

selectFav.onchange = (e) => {
    const jugadas = JSON.parse(localStorage.getItem("quini6_jugadas"));
    const fav = jugadas.find(j => j.id == e.target.value);
    if (fav) {
        fav.numeros.forEach((num, i) => inputs[i].value = num);
    }
};

// 2. Botón Guardar
document.getElementById("btn-guardar").onclick = () => {
    const jugada = Array.from(inputs).map(i => i.value.padStart(2, '0'));
    if (jugada.some(n => n === "" || n === "00")) return alert("Completa los 6 números.");

    const nombre = prompt("Nombre para esta jugada (ej: Mi Fija):");
    if (!nombre) return;

    let jugadas = JSON.parse(localStorage.getItem("quini6_jugadas")) || [];
    jugadas.push({ id: Date.now(), nombre, numeros: jugada });
    localStorage.setItem("quini6_jugadas", JSON.stringify(jugadas));
    actualizarSelector();
    alert("¡Jugada guardada!");
};

// 3. Botón Limpiar
document.getElementById("btn-limpiar").onclick = () => {
    inputs.forEach(i => i.value = "");
    document.getElementById("resultados-container").innerHTML = "";
    selectFav.value = "";
    inputs[0].focus();
};

// 4. Autofocus (Existente)
inputs.forEach((input, index) => {
    input.addEventListener('input', (e) => {
        if (e.target.value.length >= 2 && index < inputs.length - 1) inputs[index + 1].focus();
    });
});

// 5. Submit (Modificado para usar /api)
document.getElementById("compararForm").addEventListener("submit", async e => {
    e.preventDefault();
    const jugada = Array.from(inputs).map(i => i.value.padStart(2, '0'));
    if (new Set(jugada).size !== 6) return alert("⚠️ No puedes repetir números.");

    const loader = document.getElementById("loading");
    const container = document.getElementById("resultados-container");
    loader.classList.remove("hidden");
    container.innerHTML = "";

    try {
        const BACKEND_URL = "https://quini6-results-check-backend.vercel.app";
        const res = await fetch(`${BACKEND_URL}/api/comparar`, {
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
                </div>`;
            container.appendChild(div);
        });
    } catch (err) {
        loader.innerHTML = "<p style='color:red'>Error de conexión.</p>";
    }
});

document.addEventListener("DOMContentLoaded", actualizarSelector);
document.getElementById("volver").onclick = () => window.location.href = "/";