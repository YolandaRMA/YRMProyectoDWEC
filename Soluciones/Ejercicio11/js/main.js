// Ejercicio 11 · Notas del director
// Al pulsar #ver, alterna la visibilidad de #notas con la propiedad hidden.
// Cuando se vean las notas, el botón debe decir «Ocultar notas» y su atributo aria-expanded debe valer true. Cuando estén ocultas, debe decir «Mostrar notas» y el atributo debe valer false.
function alternarNotas() {
    const notas = document.querySelector('#notas');
    const boton = document.querySelector('#ver');
    notas.hidden = !notas.hidden;
    boton.textContent = notas.hidden ? 'Mostrar notas' : 'Ocultar notas';
    boton.setAttribute('aria-expanded', String(!notas.hidden));
}

// Código proporcionado. No lo modifiques.
document.querySelector('#ver').addEventListener('click', alternarNotas);
