const lista = document.getElementById("lista-jugadas");

/**
 * Renderiza la lista de jugadas guardadas en el DOM.
 * Si no hay jugadas, muestra un mensaje informativo.
 */
function renderizarJugadas() {
    const jugadas = JSON.parse(localStorage.getItem("quini6_jugadas")) || [];
    
    if (jugadas.length === 0) {
        lista.innerHTML = `
            <div style="text-align: center; margin-top: 50px; color: #64748b;">
                <p>No tienes jugadas guardadas todavía.</p>
                <p style="font-size: 0.9rem;">Guarda una desde la sección "Revisar mi Jugada".</p>
            </div>
        `;
        return;
    }

    lista.innerHTML = jugadas.map(j => `
        <div class="sorteo-card">
            <div class="card-header-gestion">
                <h3>${j.nombre}</h3>
                <button onclick="borrarJugada(${j.id})" class="btn-eliminar" title="Eliminar jugada">
                    🗑️
                </button>
            </div>
            <div class="row">
                ${j.numeros.map(n => `<div class="bolilla">${n}</div>`).join('')}
            </div>
        </div>
    `).join("");
}

/**
 * Elimina una jugada específica por su ID tras confirmar con el usuario.
 * @param {number} id - El timestamp único de la jugada.
 */
window.borrarJugada = (id) => {
    if (confirm("¿Estás seguro de que quieres eliminar esta jugada?")) {
        let jugadas = JSON.parse(localStorage.getItem("quini6_jugadas")) || [];
        jugadas = jugadas.filter(j => j.id !== id);
        localStorage.setItem("quini6_jugadas", JSON.stringify(jugadas));
        renderizarJugadas();
    }
};

// Inicialización
document.getElementById("volver").onclick = () => window.location.href = "/";
document.addEventListener("DOMContentLoaded", renderizarJugadas);