// Ejercicio 4 · La próxima sesión
// En cada section.sala busca el primer article.sesion con la clase .disponible. Añádele la clase .destacada y escribe en p.proxima la hora de time y el título de h3 separados por « · ».
// Si ese article tiene un elemento hermano anterior, añádele la clase .previa a ese hermano. Si la sala carece de sesiones disponibles, añade la clase .cerrada al section y escribe «Sin plazas» en p.proxima.
function destacarSesiones() {
    for (const sala of document.querySelectorAll('.sala')) {
        const primera = sala.querySelector('.sesion.disponible');
        const texto = sala.querySelector('.proxima');
        if (primera) {
            primera.classList.add('destacada');
            texto.textContent = primera.querySelector('time').textContent + ' · ' + primera.querySelector('h3').textContent;
            const anterior = primera.previousElementSibling;
            if (anterior) anterior.classList.add('previa');
        } else {
            sala.classList.add('cerrada');
            texto.textContent = 'Sin plazas';
        }
    }
}

// Llamada inicial proporcionada.
destacarSesiones();
