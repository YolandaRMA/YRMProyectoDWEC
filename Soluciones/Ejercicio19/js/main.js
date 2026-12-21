// Ejercicio 19 · Orden de proyección
// Ordena los article de #cortos de menor a mayor duración según data-minutos. Compara los minutos como números.
// Mueve los nodos originales dentro del mismo contenedor. En caso de empate, conserva el orden de aparición.
function ordenarCortos() {
    const lista = document.querySelector('#cortos');
    const cortos = Array.from(lista.querySelectorAll('article'));
    cortos.sort((a, b) => Number(a.dataset.minutos) - Number(b.dataset.minutos));
    for (const corto of cortos) lista.append(corto);
}

// Código proporcionado. No lo modifiques.
ordenarCortos();
