// Ejercicio 1 · El estado de los talleres
// Recorre los elementos article.sesion de #programa. Si un article tiene la clase .cancelada, escribe «Cancelada» en su span.estado y no le añadas otra clase.
// Para el resto, lee el número de b.plazas. Con cero, añade al article la clase .completa y escribe «Completa» en span.estado. Con más de cero, añade la clase .disponible y escribe «Disponible». Conserva las demás clases y el contenido de cada article.
function clasificarTalleres() {
    for (const articulo of document.querySelectorAll('#programa .sesion')) {
        const estado = articulo.querySelector('.estado');
        if (articulo.classList.contains('cancelada')) {
            estado.textContent = 'Cancelada';
        } else if (Number(articulo.querySelector('.plazas').textContent) === 0) {
            articulo.classList.add('completa');
            estado.textContent = 'Completa';
        } else {
            articulo.classList.add('disponible');
            estado.textContent = 'Disponible';
        }
    }
}

// Llamada inicial proporcionada.
clasificarTalleres();
