/*
Crea mostrarResultado(correcto). Debe mostrar el párrafo, cambiar su texto y 
aplicar solo la clase de
 resultado que corresponda, conservando aviso.
*/
let avisoDocument = document.querySelector("#aviso");
const tipoClase=document.querySelector(".aviso_oculto");

function mostrarResultado(isCorrecto){
tipoClase.style.display="block";
tipoClase.classList.toggle("correcto",isCorrecto);
tipoClase.classList.toggle("error",!isCorrecto);
tipoClase.textContent=correcto ?"Operacion completada!" , "fallo";
}



/*
Prueba true, false y false otra vez. Comprueba las clases con contains() y
 consulta el color calculado con getComputedStyle().
*/


/*
Asigna style.fontSize = "20px" y comprueba el tamaño calculado.
*/
