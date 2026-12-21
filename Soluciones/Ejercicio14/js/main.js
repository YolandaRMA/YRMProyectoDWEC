// Ejercicio 14 · Asientos del pase
// El evento llega desde #patio. Busca el button.butaca pulsado, aunque se haga clic en el span interior. Ignora los clics fuera de los botones y las butacas con clase .ocupada.
// Alterna la clase .elegida en ese button y escribe en #cantidad el total de elementos button.elegida.
function seleccionarButaca(evento) {
    const boton = evento.target.closest('button.butaca');
    if (!boton || boton.classList.contains('ocupada')) return;
    boton.classList.toggle('elegida');
    document.querySelector('#cantidad').textContent =
        document.querySelectorAll('#patio .butaca.elegida').length;
}

// Código proporcionado. No lo modifiques.
document.querySelector('#patio').addEventListener('click', seleccionarButaca);
