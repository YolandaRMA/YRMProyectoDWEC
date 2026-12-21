// Ejercicio 13 · La lista de invitados
// Cancela el envío del formulario con el evento recibido. Lee #nombre y elimina los espacios de los extremos.
// Si queda vacío, muestra «Escribe un nombre» en #aviso y no añadas nada. En otro caso, crea un li con el nombre como texto al final de #invitados y vacía tanto el campo como el aviso.
function agregarInvitado(evento) {
    evento.preventDefault();
    const campo = document.querySelector('#nombre');
    const aviso = document.querySelector('#aviso');
    const nombre = campo.value.trim();
    if (!nombre) {
        aviso.textContent = 'Escribe un nombre';
        return;
    }
    const item = document.createElement('li');
    item.textContent = nombre;
    document.querySelector('#invitados').append(item);
    campo.value = '';
    aviso.textContent = '';
}

// Código proporcionado. No lo modifiques.
document.querySelector('#alta').addEventListener('submit', agregarInvitado);
