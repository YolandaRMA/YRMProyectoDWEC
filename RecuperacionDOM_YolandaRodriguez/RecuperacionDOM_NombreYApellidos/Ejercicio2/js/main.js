// Ejercicio 2. Taquillas de la estación
// Ejecuta npm start desde Ejercicio2 y abre http://127.0.0.1:3000/.
// inicio.js carga taquillas.json y llama a pintarTaquillas con el array.

// 2.1 (1,5 pt)
// Usa los datos del objeto recibido para crear un article.taquilla. 
// Su id será el código
// de la taquilla (por ejemplo, article#N02). 
// Añade en este orden un img con el icono y
// el tamaño como texto alternativo, un h3 con el código, 
// un span.tamano con el tamaño y
// un enlace «Ver medidas» que lleve a la dirección indicada en el objeto. 
// Devuelve el
// article sin insertarlo en la página.
function crearArticle(taquilla) {
    const articleJ = document.createElement("article");
    articleJ.classList.add("taquilla");
    articleJ.dataset.id=taquilla.id;

    const imgAñad=document.createElement("img");
    imgAñad.setAttribute(taquilla.size,)
    

}

// 2.2 (1,25 pt)
// Consulta el número de maletas del objeto recibido. 
// Añade al final del article un
// p.estado y después un button. Si no hay maletas, 
// añade al article la clase .libre,
// Si hay alguna,
// añade al article la clase .ocupada, muestra en el p la cantidad 
// real (por ejemplo,
// «Maletas: 2») y crea el button.liberar con el texto «Liberar».
function completarArticle(article, taquilla) {
    
}

// 2.3 (1 pt)
// Vacía solo los div.lista de main#zonas. Recorre el array recibido. Para cada objeto,
// llama a crearArticle y pasa el article devuelto y el mismo objeto a completarArticle.
// Inserta el article en el div.lista del section cuyo id coincida con la zona de la
// taquilla (por ejemplo, section#norte). Conserva el orden dentro de cada section y
// evita duplicados al repetir la llamada.
function pintarTaquillas(taquillas) {
    // Completa esta función.
}

// 2.4 (1 pt)
// Usa el DOM. En el p.resumen de cada section de main#zonas muestra cuántos article
// están libres y el total, por ejemplo «2 de 3 libres». Añade la clase .llena al section
// si no tiene ningún article.libre y quítala en caso contrario. Actualiza los contadores
// globales span#total, span#libres y span#ocupadas. Cuenta taquillas, no maletas.
function resumirZonas() {
    // Completa esta función.
}

// 2.5 (1,25 pt)
// Vacía ul#ocupacion. Por cada article.ocupada, en orden del DOM, crea un li con un a
// que apunte al id de ese article en la misma página (por ejemplo, href="#N02"). Forma
// el texto del a con h3, span.tamano y p.estado, como en «N02 · Grande · Maletas: 2». Si
// no hay ninguna ocupada, crea un único li con «Sin taquillas ocupadas».
function listarOcupadas() {
    // Completa esta función.
}

// Las llamadas y el listener están en inicio.js.
