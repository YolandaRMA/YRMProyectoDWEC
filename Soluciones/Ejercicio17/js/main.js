// Ejercicio 17 · El selector de salas
// Conserva la primera opción de #salas y elimina las demás. Recorre el array recibido en orden.
// Por cada sala con plazas mayores que cero, crea un option cuyo value sea la propiedad id del objeto sala y cuyo texto siga el modelo «Azul (4)». Evita duplicados al repetir la llamada.
function cargarSalas(salas) {
    const lista = document.querySelector('#salas');
    while (lista.options.length > 1) lista.lastElementChild.remove();
    for (const sala of salas) {
        if (sala.plazas > 0) {
            const opcion = document.createElement('option');
            opcion.value = sala.id;
            opcion.textContent = sala.nombre + ' (' + sala.plazas + ')';
            lista.append(opcion);
        }
    }
}

// Código proporcionado. No lo modifiques.
cargarSalas([
    { id: 'a', nombre: 'Azul', plazas: 4 },
    { id: 's', nombre: 'Sol', plazas: 0 },
    { id: 'm', nombre: 'Mar', plazas: 2 }
]);
