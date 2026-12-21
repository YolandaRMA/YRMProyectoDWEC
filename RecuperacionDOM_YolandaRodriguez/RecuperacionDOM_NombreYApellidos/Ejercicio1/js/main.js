// Ejercicio 1. Salidas por vía

// 1.1 (0,75 pt)
// Recorre los article de main#salidas. Si un article tiene la clase .suprimido,
//  escribe
// «Suprimido» en su strong.estado, sea cual sea el retraso. 
// En los demás, lee
// span.minutos. Con 10 minutos o más, añade al article la clase .atrasado 
// y escribe «Con
// retraso» en strong.estado. 
// Con menos de 10, añade la clase .puntual y escribe «En
// hora».
const mainDom=document.querySelector("#salidas");


function clasificarTrenes() {
    const articulosSalidas=mainDom.querySelectorAll("article");
    articulosSalidas.forEach(articulo => {
        //console.log(articulo);
        const estadoStrong = articulo.querySelector(".estado");
        const spanMinutos=articulo.querySelector(".minutos");
        if (articulo.classList.contains("suprimido")) {
            estadoStrong.textContent = "Suprimido";
        } else if (Number(spanMinutos.textContent) >= 10) {
            articulo.classList.add("atrasado");
            estadoStrong.textContent = "Retraso";
        } else {
            articulo.classList.add("puntual");
            estadoStrong.textContent = "En hora";
        }
    
    });
}

// 1.2 (0,5 pt)
// Antes de mover los article, cuenta cuántos hay en main#salidas. 
// Escribe el total en
// span#total y las cantidades de cada clase en span#puntuales, 
// span#atrasados y
// span#suprimidos.
function contarTrenes() {
    const articulosSalidas=mainDom.querySelectorAll("article");
    console.log(articulosSalidas.length);
    let totalsalidas=articulosSalidas.length;
     const puntuales=mainDom.querySelectorAll("article.puntual");
    console.log(puntuales.length);
     const atrasados=mainDom.querySelectorAll("article.atrasado");
    console.log(atrasados.length);
     const suprimidos=mainDom.querySelectorAll("article.suprimido");
    console.log(suprimidos.length);
    document.querySelector("#total").textContent=totalsalidas;
    document.querySelector("#puntuales").textContent=puntuales.length;
    document.querySelector("#atrasados").textContent=atrasados.length;
    document.querySelector("#suprimidos").textContent=suprimidos.length;
    /*
    PERDON POR LA POCA OPTIMIZACIÓN DEL CODIGO,PODÍA HABERLO HECHO DE UNA VEZ ....
    PERO YA NO BORRO!! 
    */
}

// 1.3 (0,75 pt)
// Desde cada article.suprimido de main#salidas, localiza su section 
// y lee el h2. Crea un
// span.via con ese texto y añádelo al final del article. 
// Mueve el article original al
// final de div#incidencias. Conserva el orden de aparición.
function moverSuprimidos() {
    const articulosSalidas=mainDom.querySelectorAll("article.suprimido");
    articulosSalidas.forEach(articulo => {
    const sectionSuprimido=articulo.closest("section");
    const textoH2=sectionSuprimido.firstElementChild.textContent;
    console.log(textoH2);
    let nuevoSpan=document.createElement("span");
    nuevoSpan.classList.add("via");
    nuevoSpan.textContent=textoH2;
    articulo.append(nuevoSpan);


    const divInci=document.querySelector("#incidencias");
    divInci.append(articulo);
    });
}

// 1.4 (1 pt)
// En cada section de main#salidas, añade la clase .destacado al 
// último article.puntual.

// Escribe su hora (time) y destino (h3) en p.aviso, 
// por ejemplo «09:20 · León». 

// Si el
// article.destacado tiene un elemento hermano justo después, 
// añade la clase .siguiente a
// ese hermano. 

// Si no hay ningún article.puntual, 
// escribe «Sin trenes en hora» en p.aviso
// y añade la clase .sinPuntuales al section.
function destacarUltimo() {
    // const seccionesMain=mainDom.querySelectorAll("section");

    // seccionesMain.forEach(seccion => {
    //     const artPuntuales=seccion.querySelectorAll("article.puntual");
    //     console.log(artPuntuales);
          
    //     const ultimoPuntual=artPuntuales.lastElementChild;
    //     console.log("ultimo puntual: "+ultimoPuntual);
    //     ultimoPuntual.classList.add(".destacado");
    //     let horaUltimo=ultimoPuntual.querySelector();

    //     //console.log(document.body.querySelectorAll(".puntual"))
    //     const avisoP=seccion.querySelector("#aviso");

    /*
    NO CONSIGO LLEGAR A lastElementChild sin error,ni usando classList ni sin ello ,ni recorriendo..
    */
    // });
}

// 1.5 (1 pt)
// Vacía ul#retrasos. 
// Por cada article.atrasado de main#salidas, 
// crea un li en orden del  DOM. 
//Usa el h2 de su section y los valores de time, 
// h3 y span.minutos para escribir
// «Vía 1 · 09:45 · Burgos (10 min)». Si no hay retrasos, 
// crea un único li con «Sin
// retrasos».
function listarRetrasos() {
    const listaRetrasos=document.querySelector("#retrasos");
    listaRetrasos.replaceChildren();//sin args,vacia padre.sino remove
    const artRetrasados=mainDom.querySelectorAll("article.atrasado");
    let nuevoLi=document.createElement("li");
    if (artRetrasados.length=0) {
        nuevoLi.textContent="Sin retrasos."
        listaRetrasos.prepend(nuevoLi);
    } else {
        artRetrasados.forEach(articulo => {
        const sectionAr=articulo.closest("section");
        const textH2=sectionAr.firstElementChild.textContent;
        const time=articulo.querySelector("time").textContent;
        const txtH3=articulo.querySelector("h3").textContent;
        const spanMinuts=articulo.querySelector("span.minutos").textContent;

        
        nuevoLi.textContent=(textH2+" · "+time+" · "+txtH3+" ("+spanMinuts+" min)")
        listaRetrasos.prepend(nuevoLi);
    });
    }

}

// Ejecución inicial. Mantén este orden.
clasificarTrenes();
contarTrenes();
moverSuprimidos();
destacarUltimo();
listarRetrasos();
