/*
Obtén los enlaces de #recursos y construye un array con sus textos, 
eliminando los espacios sobrantes mediante trim()
*/
const LISTADO_LI_DOM = document.querySelector("#tareas");
const LISTA=LISTADO_LI_DOM.querySelectorAll("li");

let n=0;
LISTA.forEach((li) => {
    n++;
    console.log(n +" " +li.textContent);
});

/*
Filtra los textos que contengan «guía» sin distinguir mayúsculas y 
minúsculas. Muestra el array completo y el filtrado
*/

const LISTADO_URGENTE=LISTADO_LI_DOM.querySelectorAll(".urgente");


LISTADO_URGENTE.forEach((li) => {
   
    console.log(li.textContent);
});
 console.log("tareas urgentes: "+LISTADO_URGENTE.lengt);
/*
Comprobación: el primer array contiene 4 cadenas y el segundo contiene 2. La página debe conservar su contenido.
*/
