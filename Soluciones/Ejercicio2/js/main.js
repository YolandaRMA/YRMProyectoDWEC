// Ejercicio 2 · El inventario del estudio
// Cuenta los elementos article.equipo que hay dentro de #inventario. Cada article representa un equipo y tiene la clase .libre o .prestado.
// Escribe el total en #total, la cantidad de equipos libres en #libres y la de prestados en #prestados. Excluye el material de reparación. Conserva los textos del resumen.
function contarEquipos() {
    const inventario = document.querySelector('#inventario');
    document.querySelector('#total').textContent = inventario.querySelectorAll('.equipo').length;
    document.querySelector('#libres').textContent = inventario.querySelectorAll('.equipo.libre').length;
    document.querySelector('#prestados').textContent = inventario.querySelectorAll('.equipo.prestado').length;
}

// Llamada inicial proporcionada.
contarEquipos();
