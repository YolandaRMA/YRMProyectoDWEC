/*
Obtén los enlaces de #recursos y construye un array con sus textos, 
eliminando los espacios sobrantes mediante trim()
*/
const LISTADO_RECURSOS_DOM= document.querySelector("#recursos");
const LISTADO_A=LISTADO_RECURSOS_DOM.querySelectorAll("a");


LISTADO_A.forEach((a) => {
   
    console.log(a.textContent);
});

let lista =Array.from(LISTADO_A, enlace => ({ 
   enlace.textContent();
}));
/*
Filtra los textos que contengan «guía» sin distinguir mayúsculas y 
minúsculas. Muestra el array completo y el filtrado
*/


/*
Comprobación: el primer array contiene 4 cadenas y el 
segundo contiene 2. La página debe conservar su contenido.
*/
