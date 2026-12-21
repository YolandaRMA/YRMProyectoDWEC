// Ejercicio 16 · Un article por equipo
// Recibes un objeto equipo con codigo, nombre y marca. Crea un article con la clase .equipo y usa el código como id. El primer article debe poder seleccionarse con #cam1.
// Añade en orden un h3 con el nombre y un span de clase .marca con la marca. Devuelve el article. El código proporcionado se encarga de insertarlo.
function crearArticle(equipo) {
    const articulo = document.createElement('article');
    articulo.id = equipo.codigo;
    articulo.className = 'equipo';
    const titulo = document.createElement('h3');
    titulo.textContent = equipo.nombre;
    const marca = document.createElement('span');
    marca.className = 'marca';
    marca.textContent = equipo.marca;
    articulo.append(titulo, marca);
    return articulo;
}

// Código proporcionado. No lo modifiques.
const equipos = [
    { codigo: 'cam1', nombre: 'Cámara', marca: 'Lumen' },
    { codigo: 'tri2', nombre: 'Trípode', marca: 'Atlas' }
];
for (const equipo of equipos) {
    const articulo = crearArticle(equipo);
    if (articulo) document.querySelector('#altas').append(articulo);
}
