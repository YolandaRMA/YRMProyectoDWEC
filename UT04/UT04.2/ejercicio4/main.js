
/*
Selecciona únicamente el enlace destacado. Desde él,
obtén su li con parentElement y su section con closest().
*/

const DOM_destacado =document.querySelector(".destacado");
const padre_dom=DOM_destacado.parentElement;
console.log(padre_dom)

//closest() empieza por el propio elemento y asciende hasta
//encontrar una coincidencia, o devuelve null.
const busqueda_section_closets=DOM_destacado.closest("section");
console.log(busqueda_section_closets);

/*
Localiza los li anterior y siguiente mediante navegación y
muestra sus textos con trim(). Comprueba con matches() si
el li actual tiene la clase actual.
*/

const li_anterior=padre_dom.previousElementSibling;
console.log(li_anterior.textContent.trim());

const li_siguiente=padre_dom.nextElementSibling;
console.log(li_siguiente.textContent.trim());

console.log(padre_dom.matches(".actual"));

/*
Compara children y childNodes del ul. Comprueba qué
devuelve previousElementSibling en el primer li y explica
el resultado.
*/
const dom_ul=padre_dom.parentElement;
console.log(dom_ul.children);
console.log(dom_ul.childNodes);
console.log(li_anterior.previousElementSibling);