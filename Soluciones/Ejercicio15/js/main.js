// Ejercicio 15 · Antes de grabar
// Cada vez que cambie una casilla de #tareas, cuenta las marcadas y el total. Escribe el resultado en #avance con el formato «2 de 3».
// Habilita #grabar solo cuando todas estén marcadas. Si se desmarca alguna, vuelve a deshabilitarlo.
function revisarPreparativos() {
    const total = document.querySelectorAll('#tareas input[type="checkbox"]').length;
    const hechas = document.querySelectorAll('#tareas input:checked').length;
    document.querySelector('#avance').textContent = hechas + ' de ' + total;
    document.querySelector('#grabar').disabled = hechas !== total;
}

// Código proporcionado. No lo modifiques.
document.querySelector('#tareas').addEventListener('change', revisarPreparativos);
