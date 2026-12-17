// EJERCICIO 1 · JORNADAS AUDIOVISUALES

// 1.1 · 0,75 pt
// Recorre las sesiones de #programa. Escribe en .estado «Cancelada» si el article tiene
// la clase cancelada, aunque marque cero plazas. En las demás, lee .plazas. Con cero,
// añade la clase completa y escribe «Completa». Con plazas, añade disponible y escribe
// «Disponible». Conserva el resto de la ficha.

const DOM_PROGRAMA = document.getElementById("programa");
const ARTICLES_SESION_DOM =document.querySelector("article");
const STRONGS_ART_DOM=ARTICLES_SESION_DOM.querySelector(".estado");

console.log(STRONGS_ART_DOM.textContent);
const can=document.querySelector(".sesion cancelada");
console.log(STRONGS_ART_DOM.textContent="cancelada");





function clasificarSesiones() {
    const sesionesPrograma=document.querySelectorAll("#programa .sesion");

    for (let index = 0; index < sesionesPrograma.length; index++) {
        const sesion = sesionesPrograma[index];
        const plazas=Number(sesionesPrograma.querySelector(".plazas").textContent);
        const estado=sesionesPrograma.querySelector(".estado");

        if(sesion.classList.contains("cancelada"))
            estado.textContent="Cancelada";
    }
      }
  

// 1.2 · 0,5 pt
// Antes de mover fichas, escribe en #total el número de sesiones, en #libres el de
// disponibles, en #llenas el de completas y en #bajas el de canceladas. Cuenta sesiones
// por su clase, no sumes las plazas.
function actualizarResumen() {
    
}

// 1.3 · 0,75 pt
// Localiza las sesiones canceladas de #programa. Desde cada una, busca su sala y lee el
// h2. Crea un span de clase origen con el nombre de la sala, añádelo a la ficha y mueve
// el article original al final de #cancelaciones. Respeta el orden de aparición y evita
// duplicados.
function moverCanceladas() {
    // Completa esta función.
}

// 1.4 · 1 pt
// En cada sala, busca la primera sesión disponible y añade a su article la clase
// destacada. Escribe en .proxima su hora y título, por ejemplo «09:00 · Luz natural». Si
// no hay disponibles, escribe «Sin plazas» y añade a la sala la clase cerrada. Si la
// destacada tiene un hermano anterior, añade a ese hermano la clase previa.
function destacarPorSala() {
      const salas=DOM_PROGRAMA.querySelectorAll(".salas")
}

// 1.5 · 1 pt
// Vacía #guia. Por cada sesión disponible crea un li con el formato «Sala Hufflepuff · 09:00 · Luz
// natural (4 plazas)». Obtén la sala desde la ficha y conserva el orden del programa. Si
// no queda ninguna disponible, crea un único li con «Sin sesiones disponibles».
function crearGuia() {
    // Completa esta función.
}

// Ejecución inicial. Mantén este orden.
clasificarSesiones();
actualizarResumen();
moverCanceladas();
destacarPorSala();
crearGuia();
