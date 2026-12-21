// Ejercicio 18 · Disponibilidad por sección
// En cada section cuenta los elementos article.equipo y cuántos tienen la clase .libre. Escribe en su p.resumen un texto como «1 de 3 disponibles».
// Añade la clase .cerrada a los elementos section sin equipos libres y quítala de los demás, aunque ya estuviera en el HTML.
function resumirSecciones() {
    for (const grupo of document.querySelectorAll('section')) {
        const total = grupo.querySelectorAll('.equipo').length;
        const libres = grupo.querySelectorAll('.equipo.libre').length;
        grupo.querySelector('.resumen').textContent = libres + ' de ' + total + ' disponibles';
        grupo.classList.toggle('cerrada', libres === 0);
    }
}

// Código proporcionado. No lo modifiques.
resumirSecciones();
