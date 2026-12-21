// Ejercicio 5 · El registro de préstamos
// Vacía #registro y recorre los elementos article.equipo.prestado de #equipos en el orden del DOM.
// Por cada article crea un li con un enlace a ese article. Forma el texto con el h3 y el span de clase .persona siguiendo el modelo «Cámara · Ana». Para la cámara, el atributo href debe valer «#cam01».
// Si no hay préstamos, añade un único li con el texto «Sin préstamos activos» y sin enlace.
function crearRegistro() {
    const lista = document.querySelector('#registro');
    lista.replaceChildren();
    const articulos = document.querySelectorAll('#equipos .equipo.prestado');
    if (articulos.length === 0) {
        const aviso = document.createElement('li');
        aviso.textContent = 'Sin préstamos activos';
        lista.append(aviso);
    }
    for (const articulo of articulos) {
        const elemento = document.createElement('li');
        const enlace = document.createElement('a');
        enlace.href = '#' + articulo.id;
        enlace.textContent = articulo.querySelector('h3').textContent + ' · ' + articulo.querySelector('.persona').textContent;
        elemento.append(enlace);
        lista.append(elemento);
    }
}

// Llamada inicial proporcionada.
crearRegistro();
