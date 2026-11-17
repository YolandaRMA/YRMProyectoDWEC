let producto={
    nombre: "Mochila",
    descripcion :"Mochila de clase",
    precio:"24.5",
    carecteristicas: Array.from(document.querySelectorAll(".caracteristicas li"), li=>
    li.textContent)
} 

console.log(producto);  



let contador=0;
producto.forEach((li) => {
    contador++;
    console.log(contador +" " +li.textContent);
});
