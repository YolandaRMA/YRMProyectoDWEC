/*
Lee los tres controles con value. 
Convierte precio y cantidad y escribe el resumen del
 pedido con textContent. Calcula el total con dos decimales
*/ 
const DOM_NOMBRE=document.querySelector("#nombre");
const DOM_PRECIO=document.querySelector("#precio");
const DOM_CANTIDAD=document.querySelector("#cantidad");
const DOM_RESUMEN=document.querySelector("#resumen");
console.log(DOM_NOMBRE.value +" \n"+DOM_PRECIO.value+" \n"+DOM_CANTIDAD.value)
 
let precioCambiado=Number(DOM_PRECIO.value);
console.log(precioCambiado);

let cantidadCambiada=Number(DOM_CANTIDAD.value);
console.log(cantidadCambiada);

console.log(DOM_RESUMEN.textContent)
/*
Rechaza el nombre o los campos vacíos, 
un precio no numérico o negativo y una 
cantidad que no sea un entero positivo. 
Muestra un mensaje de error en #resumen.
*/



/*
Prueba modificando los atributos value del HTML
 y recargando. No necesitas eventos. 
 El caso inicial debe dar 25.00 €
*/