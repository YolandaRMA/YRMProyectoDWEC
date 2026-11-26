const DOM_LI =document.querySelector("#leer");
let nuevo_li=document.createElement("li");
nuevo_li.textContent= "Probar el codigo";

DOM_LI.after(nuevo_li);

