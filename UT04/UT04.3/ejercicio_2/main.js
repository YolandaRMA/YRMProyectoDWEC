const panel = document.querySelector("#panel");
const label = document.querySelector("#label");


panel.addEventListener("click", () => {
console.log("1. Captura");
}, { capture: true });

label.addEventListener("click", () => {
console.log("2. Destino");
});

panel.addEventListener("click", () => {
console.log("3. Burbujeo");
});


panel.addEventListener("click", (event) => {
console.log(event.target.tagName); // SPAN
console.log(event.currentTarget.id); // panel
});

const button = panel.querySelector("button");
 button.addEventListener("click", (event) => {
event.stopPropagation();
 });

// Al pulsar el texto, el clic llega al botón.
// El panel ya lo vio en captura. Falta su log de burbujeo.
/*
1. Antes de añadir stopPropagation(), predice el orden de los mensajes 
numerados al pulsar el texto del botón.
*/


/*
2. Comprueba qué devuelve target y 
qué devuelve currentTarget dentro del listener del panel.
*/

/*
3. Añade el listener del botón que detiene la propagación. 
Indica qué mensajes siguen apareciendo y explica por qué.
*/
