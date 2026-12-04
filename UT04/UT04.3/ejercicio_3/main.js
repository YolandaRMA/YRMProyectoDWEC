const helpButton = document.querySelector("#show-help");
const help = document.querySelector("#help");
function toggleHelp() {
help.hidden = !help.hidden;
helpButton.setAttribute("aria-expanded", !help.hidden);
}
helpButton.addEventListener("click", toggleHelp);



function logEvent(event) {
console.log(event.type); // click
}
helpButton.addEventListener("click", logEvent);
// Para retirarla más tarde:
// helpButton.removeEventListener("click", logEvent);



//const input = document.querySelector("#task-input");
//const counter = document.querySelector("#counter");
// function updateCounter() {
//     if(input.value.trim()!=""){
//      counter.textContent = "Longitud: " + input.value.length;   
//     }
//     else{

// counter.textContent = "Longitud: 0" ;
// //desactivar boton cuando este vacio o espacios en blanco
// const addButton = form.querySelector('[type="submit"]');
// addButton.disabled;

// }}


//contador sin trim
const input = document.querySelector("#task-input");
const counter = document.querySelector("#counter");

function updateCounter() {
counter.textContent = "Longitud: " + input.value.length;
}
input.addEventListener("input", updateCounter);
updateCounter();

const form = document.querySelector("#task-form");
// form.addEventListener("submit", (event) => {
// event.preventDefault();
// const text = input.value.trim();
// if (text === "") return;
// insertTask(text);
// input.value = "";
// updateCounter();
// });


const DOMlist = document.querySelector("#tasks");

DOMlist.addEventListener("click", (event) => {
const target = event.target;
if (!(target instanceof Element)) return;
const selector = 'button[data-action="remove"]';
const button = target.closest(selector);
if (!button || !list.contains(button)) return;
button.closest("li")?.remove();
});



function insertTask(text) {
const task = document.createElement("li");
task.textContent = text + " ";

const button = document.createElement("button");
button.type = "button";
button.dataset.action = "remove";
button.textContent = "Eliminar";
button.setAttribute("aria-label","Eliminar tarea: " + text);
task.append(button);
DOMlist.append(task);
}