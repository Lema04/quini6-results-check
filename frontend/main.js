document.addEventListener("click", (e) => {
    // Buscamos el ID en el elemento o en su padre (por si clickean el icono)
    const targetId = e.target.closest('button')?.id;

    if (targetId === "verResultados") {
        window.location.href = "/resultados";
    }
    if (targetId === "comparar") {
        window.location.href = "/comparar";
    }
});