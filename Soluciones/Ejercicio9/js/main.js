// Ejercicio 9 · Una selección para portada
// Vacía #portada. Por cada article.favorita de #galeria, crea una copia completa con cloneNode y añádela a #portada en el orden original.
// Quita la clase .favorita solo de la copia y añade la clase .destacada. Conserva todos los elementos article originales.
function copiarFavoritas() {
    const portada = document.querySelector('#portada');
    portada.replaceChildren();
    for (const foto of document.querySelectorAll('#galeria article.favorita')) {
        const copia = foto.cloneNode(true);
        copia.classList.replace('favorita', 'destacada');
        portada.append(copia);
    }
}

// Código proporcionado. No lo modifiques.
copiarFavoritas();
