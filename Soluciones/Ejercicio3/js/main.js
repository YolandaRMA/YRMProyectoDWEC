// Ejercicio 3 · Cambios en el programa
// Localiza los elementos article.sesion con la clase .cancelada dentro de #programa. Desde cada article, busca su antepasado section.sala y lee el texto del h2.
// Crea un span de clase .origen con ese texto y añádelo al final del article. Mueve el article original al final de #cancelaciones. Respeta el orden y evita duplicados si se vuelve a llamar a la función.
function moverCanceladas() {
    const destino = document.querySelector('#cancelaciones');
    for (const articulo of document.querySelectorAll('#programa .sesion.cancelada')) {
        const origen = document.createElement('span');
        origen.classList.add('origen');
        origen.textContent = articulo.closest('.sala').querySelector('h2').textContent;
        articulo.append(origen);
        destino.append(articulo);
    }
}

// Llamada inicial proporcionada.
moverCanceladas();
