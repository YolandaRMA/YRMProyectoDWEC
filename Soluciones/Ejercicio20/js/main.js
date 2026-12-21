// Ejercicio 20 · La guía del festival
// Vacía #guia y recorre los elementos article.disponible de #programa en orden. Obtén de cada article el nombre de la sala en el h2 de section.sala, la hora en time y el título en h3.
// Crea un li por cada article con un enlace a su id (por ejemplo, #s1) y el formato «Sala Sur · 09:00 · Retrato». Si no hay disponibles, crea un único li sin enlace con «Sin sesiones disponibles».
function crearGuia() {
    const guia = document.querySelector('#guia');
    guia.replaceChildren();
    const sesiones = document.querySelectorAll('#programa .sesion.disponible');
    if (sesiones.length === 0) {
        const aviso = document.createElement('li');
        aviso.textContent = 'Sin sesiones disponibles';
        guia.append(aviso);
    }
    for (const articulo of sesiones) {
        const sala = articulo.closest('.sala').querySelector('h2').textContent;
        const hora = articulo.querySelector('time').textContent;
        const titulo = articulo.querySelector('h3').textContent;
        const item = document.createElement('li');
        const enlace = document.createElement('a');
        enlace.href = '#' + articulo.id;
        enlace.textContent = sala + ' · ' + hora + ' · ' + titulo;
        item.append(enlace);
        guia.append(item);
    }
}

// Código proporcionado. No lo modifiques.
crearGuia();
