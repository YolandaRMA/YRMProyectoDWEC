/*
Cambia la foto por img/playa.jpg y actualiza su alt. 
Modifica la ruta del enlace a /playa y elimina su title.

*/
const fotoDom = document.querySelector("#foto");
fotoDom.setAttribute("src"," img/playa.jpg");
//foto.src="contenido a cambiar"; se puede acceder al atributo ya definido src sin necesidad se settear

 const infoDom=document.querySelector("#informacion");
infoDom.setAttribute("href","/playa");
infoDom.removeAttribute("title");


/*
Lee data-precio, 
conviértelo a número y calcula en consola el coste para dos personas. 
Guarda «playa» en data-tipodestino y habilita el botón.
*/
let destinoDom=document.querySelector("#destino");
let precioData=Number(destinoDom.dataset.precio);
console.log("Precio para dos personas: "+precioData*2);
destinoDom.dataset.tipoDestino="Playa";

/*
Comprobación: el coste es 91, el title ya no existe y dataset.tipoDestino devuelve «playa».
*/
