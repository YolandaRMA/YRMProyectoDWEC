// Ejercicio 6 · Las pistas de audio
// Recorre los enlaces de #pistas. Cada uno tiene un atributo data-archivo con el nombre de un fichero.
// Asigna a href la ruta relativa formada por audio/ y el nombre del archivo. Asigna a download el nombre del archivo sin la carpeta. Conserva el texto de cada enlace.
function enlazarPistas() {
    for (const enlace of document.querySelectorAll('#pistas a')) {
        const archivo = enlace.dataset.archivo;
        enlace.setAttribute('href', 'audio/' + archivo);
        enlace.download = archivo;
    }
}

// Código proporcionado. No lo modifiques.
enlazarPistas();
