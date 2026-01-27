addEventListener("click", e => {
    if (e.target.tagName === "BUTTON" && e.target.id === "volver") {
        window.location.href = "../main/main.html";
    }
});

addEventListener("submit", async e => {
    e.preventDefault();
    if (e.target.id === "compararForm") {
        const nro1 = document.getElementById("nro1").value;
        const nro2 = document.getElementById("nro2").value;
        const nro3 = document.getElementById("nro3").value;
        const nro4 = document.getElementById("nro4").value;
        const nro5 = document.getElementById("nro5").value;
        const nro6 = document.getElementById("nro6").value;

        const jugada = [nro1, nro2, nro3, nro4, nro5, nro6];

        for (let i = 0; i < jugada.length; i++) {
            if (jugada[i].length === 1) {
                jugada[i] = '0' + jugada[i];
            }
        }

        console.log(jugada);
        try {
            const response = await fetch("http://localhost:8000/comparar",  {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ jugada })
        });
        
        const resultados = await response.json();
        
        const resultadosDiv = document.getElementById("resultados");
        resultadosDiv.innerHTML = `<h2>Resultados del último sorteo</h2>`;
        for (sorteo of resultados) {
            const sorteoDiv = document.createElement("div");
            sorteoDiv.className = "sorteo";
            sorteoDiv.innerHTML = `<h3>${sorteo.titulo}</h3>`
            const nrosDiv = document.createElement("div");
            nrosDiv.className = "numeros";
            for (nro of sorteo.numeros_sorteados) {
                const nroDiv = document.createElement("div");
                
                if (sorteo.aciertos.includes(nro)) {
                    nroDiv.className = "acierto";
                } else {
                    nroDiv.className = "nro";
                }
                nroDiv.textContent = nro;
                nrosDiv.appendChild(nroDiv);
            }
            sorteoDiv.appendChild(nrosDiv);
            resultadosDiv.appendChild(sorteoDiv);
        }
        } catch (error) {
            console.error("Error al conectar con el servidor: ", error);
            return;
        }
    }
});