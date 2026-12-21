// Ejercicio 8 · Limpieza de la cola
// Elimina de #cola los li con clase .caducada. Mantén el orden de los demás y conserva el historial.
// Escribe en #pendientes cuántos li quedan en la cola.
function limpiarCola() {
    const cola = document.querySelector('#cola');
    for (const tarea of cola.querySelectorAll('li.caducada')) {
        tarea.remove();
    }
    document.querySelector('#pendientes').textContent = cola.querySelectorAll('li').length;
}

// Código proporcionado. No lo modifiques.
limpiarCola();
