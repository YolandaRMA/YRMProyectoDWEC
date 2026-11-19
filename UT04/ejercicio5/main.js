/*
Crea un objeto producto con nombre «Mochila», 
descripción «Mochila de clase», 
precio 24.5 y un array con las tres características 
del HTML
*/
const PRODUCTO_DOM =document.querySelector("#producto");



let producto={
    nombre: "Mochila",
    descripcion :"Mochila de clase",
    precio:"24.5",
    carecteristicas: Array.from(document.querySelectorAll(".caracteristicas li"), li=>
    li.textContent)
} 

console.log(producto);  

/*Actualiza la ficha con textContent. 
Muestra el precio con dos decimales y
 numera las características usando los 
 textos del array. */
function modificarData(){
PRODUCTO_DOM.querySelector(".nombre").textContent=producto.nombre;
PRODUCTO_DOM.querySelector(".descripcion").textContent=producto.descripcion;
PRODUCTO_DOM.querySelector(".precio").textContent=producto.precio;

PRODUCTO_DOM.querySelectorAll(".caracteristicas li").forEach((li ,i)=>{
    li.textContent= "" + (i+1) + " "*producto.carecteristicas[i] 
});

}
 modificarData();
  modificarData();
/*
Ejecuta dos veces la función de actualización. 
Comprobación: el precio es 24.50 € y 
cada característica conserva una sola numeración
*/
