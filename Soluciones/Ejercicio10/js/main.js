// Ejercicio 10 · Reparto de material
// Recorre los article de #entrada. Usa data-zona para buscar el destino correspondiente, por ejemplo, #video o #audio.
// Mueve cada article original al final del div.lista de su destino. Si el destino no existe, deja el article en #entrada. Conserva el orden y el material ya colocado.
function repartirMaterial() {
    for (const articulo of document.querySelectorAll('#entrada article')) {
        const destino = document.getElementById(articulo.dataset.zona);
        if (destino) {
            destino.querySelector('.lista').append(articulo);
        }
    }
}

// Código proporcionado. No lo modifiques.
repartirMaterial();
