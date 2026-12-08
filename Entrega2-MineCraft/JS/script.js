class Item {
    
    constructor(nombre, descripcion, cantidad, maxStack) {
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.maxStack = maxStack; // Primero guardo el máximo permitido.
    this.cantidad = cantidad; // Así pasa por el setter y se valida para controlar sus limites
}
    set cantidad(valor) {
        if (valor < 0) {
            this._cantidad = 0;
        } else if (valor > this.maxStack) {
            this._cantidad = this.maxStack;
        } else {
            this._cantidad = valor;
        }
    }
    get cantidad() {
        return this._cantidad;
    }
    /*
    plantillas (template literals)
    " "  texto normal, NO interpreta ${}
    ' '  texto normal, NO interpreta ${}
    ` `  permite usar ${variable}
    */
    mostrarInformacion() {
        return `${this.nombre} - ${this.descripcion} - Cantidad: ${this.cantidad}/${this.maxStack}`;
    }
    // Se indican las propiedades que se almacenarán al convertir el objeto a JSON
    //para evitar en json el _ de _cantidad
    toJSON() {
        return {
            nombre: this.nombre,
            descripcion: this.descripcion,
            cantidad: this.cantidad,
            maxStack: this.maxStack
        };
    }
}


// Se declara el array que almacenará los datos recuperados del servidor.
let inventario = []; //en version anterior se creaba y rellenaba ahora almacenados en inventario.json
// Se seleccionan los contenedores en los que se mostrarán
// las casillas del inventario y de la barra de accesos rápidos.
const barraAccesos = document.querySelector("#barraAccesos");
const contenedorInventario = document.querySelector("#inventario");
// Se seleccionan los elementos necesarios para gestionar apertura y cierre del formu
const dialogAnadir = document.querySelector("#dialogAnadir");
const botonAbrir = document.querySelector("#abrirDialog");
const botonCancelar = document.querySelector("#cancelarDialog");
// Se seleccionan los formularios del dialog.
const formularioAnadir = document.querySelector("#formularioAnadir");
const formularioDatos = document.querySelector("#formularioDatos");

//campos de los formularios.
const nombreObjeto = document.querySelector("#nombreObjeto");
const nombreSeleccionado = document.querySelector("#nombreSeleccionado");
const descripcionObjeto = document.querySelector("#descripcionObjeto");
const maxStackObjeto = document.querySelector("#maxStackObjeto");
const cantidadObjeto = document.querySelector("#cantidadObjeto");
//contenedor de los campos de un objeto nuevo.
const datosObjetoNuevo = document.querySelector("#datosObjetoNuevo");
//botón para cancelar el segundo formulario.
const botonCancelarDatos = document.querySelector("#cancelarDatos");
//elemento en el que se muestra el resultado de las operaciones.
const mensajeInventario = document.querySelector("#mensajeInventario");


/*
Se realiza una petición GET al servidor para recuperar los datos del inventario almacenados eninv.json.
Se recorren las filas y columnas para convertir los objetos recuperados en instancias de la clase Item.
Cuando respuesta.json() recuperamos objetos JavaScript normales, perono tienen los métodos de clase Item.
*/
async function cargarInventario() {
    try {
        // Se solicita el inventario al servidor mediante fetch.
        const respuesta = await fetch("/inventario", {
            method: "GET"
        });
        // Se comprueba que la petición se haya realizado correctamente.
        if (!respuesta.ok) {
            throw new Error("No se pudo cargar el inventario.");
        }
        // Se convierte la respuesta JSON en datos JavaScript.
        const datos = await respuesta.json();
        // Se recorre cada fila de la matriz.
        //dos map() porque array bidimensional uno filas y otro columnas
        inventario = datos.map(fila => {
            // Se recorren las casillas de cada fila.
            return fila.map(item => {
                // Si la casilla está vacía, se conserva su valor null.
                if (item == null) {
                    return null;
                }
                // Se crea una instancia de Item con los datos recuperados.
                return new Item(
                    item.nombre,
                    item.descripcion,
                    item.cantidad,
                    item.maxStack
                );
            });
        });
        // Se comprueba provisionalmente el contenido del inventario.
        console.table(inventario);
        console.log("Inventario cargado correctamente.");
        mostrarInventario();//representa el inventario después de recuperar los datos porque fetch() es asíncrono.
    } catch (error) {
        console.error("Error al cargar el inventario:", error);
    }
}
/*
Se envía el inventario actualizado al servidor mediante una petición POST para 
guardar los cambios en el archivo JSON.
 */
async function guardarInventario() {
    const respuesta = await fetch("/inventario", {
        method: "POST", //establece el método de la peticiin
        headers: { //indica el formato de los datos enviados
            "Content-Type": "application/json" //indica que los datos están en formato JSON
        },
        body: //datos que se envían al servidor
        JSON.stringify(inventario)//matriz a texto JSON utilizando toJSON()
    });

    // Se comprueba que el guardado se haya realizado correctamente.
    if (!respuesta.ok) {
        throw new Error("No se pudo guardar el inventario.");
    }
}
/*
devuelve todas las posiciones donde aparece ese objeto,
guardando fila, columna y e item.
*/
function buscarItemPorNombre(nombreBuscado) {
    let posicionesEncontradas = [];

    //minúsculas para comparar 
    nombreBuscado = nombreBuscado.trim().toLowerCase();

    for (let fila = 0; fila < inventario.length; fila++) {
        for (let columna = 0; columna < inventario[fila].length; columna++) {

            let item = inventario[fila][columna];

            // Comprueba hueco no este vacio ycoincida el nombre.
            if (item != null && item.nombre.toLowerCase() == nombreBuscado) {
                posicionesEncontradas.push({ 
            //push añade un elemento al final de un array
                    fila: fila,
                    columna: columna,
                    item: item
                });
            }
        }
    }

    return posicionesEncontradas;
}


//calcula cuántas unidades caben enstack y resta cantidad actual al máximo permitido.
function cantidadHastaElMaximo(item) {
    return item.maxStack - item.cantidad;
}


/*
 Busca hueco vacío y guarda parte de las unidades que todavía quedan por añadir.
devuelve las unidades que no ha podido guardar.
*/
function añadirCantidadAHuecoVacio(item, cantidadPendiente) {
    for (let fila = 0; fila < inventario.length; fila++) {
        for (let columna = 0; columna < inventario[fila].length; columna++) {
            //crear stack nuevo si hueco vacio
            if (inventario[fila][columna] == null) {
                // No guarda más unidades de las que permite el stack.
                let cantidadAIntroducir = Math.min(
                    cantidadPendiente,
                    item.maxStack
                );
                //Crea un nuevo Item con los datos del objeto añadiendo.
                inventario[fila][columna] = new Item(
                    item.nombre,
                    item.descripcion,
                    cantidadAIntroducir,
                    item.maxStack
                );

                // Resta las unidades
                cantidadPendiente -= cantidadAIntroducir;

                // Si se ha guardado todo, no seguir buscando.
                if (cantidadPendiente == 0) {
                    return 0;
                }
            }
        }
    }

    // Si no quedan huecos, devuelve unidades sobrantes
    return cantidadPendiente;
}


/*
Se recorren las filas y columnas del inventario para crearlas 36 casillas mediante el DOM.
primera fila se añade a la barra de accesos rápidos y las tres restantes al inventario principal*/
function mostrarInventario() {

    // Se vacían los contenedores para evitar duplicar las casillas
    // cada vez que se actualiza el inventario.
    barraAccesos.textContent = "";
    contenedorInventario.textContent = "";
    for (let fila = 0; fila < inventario.length; fila++) {
        for (let columna = 0; columna < inventario[fila].length; columna++) {
            let item = inventario[fila][columna];
            // Se crea un elemento div para representar cada casilla.
            let casilla = document.createElement("div");
            // Se asigna una clase para aplicar posteriormente los estilos.
            casilla.classList.add("casilla");
            // Se guardan las coordenadas de la casilla.dataset saber exactamente 
            // posición del array corresponde al objeto.
            casilla.dataset.fila = fila;
            casilla.dataset.columna = columna;
            // Si la casilla contiene un objeto, se muestra su información.
            if (item != null) {
                casilla.textContent = `${item.nombre} ${item.cantidad}/${item.maxStack}`;
                casilla.classList.add("ocupada");
            } else {
                casilla.classList.add("vacia");
            }
            // La primera fila pertenece a la barra de accesos rápidos.
            if (fila == 0) {
                barraAccesos.append(casilla);
            } else {
                contenedorInventario.append(casilla);
            }
        }
    }
}
/*
const mostrarInventario = () => {
    for (let fila = 0; fila < inventario.length; fila++) {
        for (let columna = 0; columna < inventario[fila].length; columna++) {
            if (inventario[fila][columna] == null) {
                console.log(`Posición [${fila}][${columna}]: VACÍO`);
            } else {
                console.log(`Posición [${fila}][${columna}]: ${inventario[fila][columna].mostrarInformacion()}`);
            }
        }
    }
};
*/
function mostrarBarraAccesos() {
    inventario[0].forEach((item, columna) => {
//foreach recorre todos los elementos de un array y ejecuta una operación con cada uno
        if (item == null) {
            console.log(`Posición [0][${columna}]: VACÍO`);
        } else {
            console.log(`Posición [0][${columna}]: ${item.mostrarInformacion()}`);
        }

    });
}

const buscarObjeto = () => {
    let nombreBuscado = prompt("Introduce el nombre del objeto:");

    if (nombreBuscado == null || nombreBuscado.trim() == "") {
        alert("Debes introducir un nombre.");
        return;
    }

    nombreBuscado = nombreBuscado.trim().toLowerCase();

    let encontrado = false;

    for (let fila = 0; fila < inventario.length; fila++) {
        for (let columna = 0; columna < inventario[fila].length; columna++) {

            let item = inventario[fila][columna];

            if (item != null && item.nombre.toLowerCase() == nombreBuscado) {
                console.log(`Objeto encontrado en [${fila}][${columna}]`);
                console.log(`Nombre: ${item.nombre}`);
                console.log(`Descripción: ${item.descripcion}`);
                console.log(`Cantidad: ${item.cantidad}/${item.maxStack}`);

                encontrado = true;
            }
        }
    }

    if (!encontrado) {
        console.log("El objeto no existe en el inventario.");
    }
};

/*se comprueba si ya existe,rellena stacks incompletos y si hace falta
utiliza huecos vacíos.
 */
function anadirObjeto(nombre, descripcion, maxStack, cantidad) {
    nombre = nombre.trim();
    // Se buscan los stacks existentes del objeto.
    let posiciones = buscarItemPorNombre(nombre);
    // Si el objeto existe, se recuperan sus datos originales.
    if (posiciones.length > 0) {
        descripcion = posiciones[0].item.descripcion;
        maxStack = posiciones[0].item.maxStack;
        nombre = posiciones[0].item.nombre;

    } else {
        // Se normaliza el nombre del objeto nuevo.
        nombre = nombre.charAt(0).toUpperCase() + nombre.slice(1).toLowerCase();
    }
    // Se crea un objeto temporal con los datos necesarios.
    let nuevoItem = new Item(nombre, descripcion, 1, maxStack);
    // Se almacenan las unidades pendientes de colocar.
    let cantidadPendiente = cantidad;
    // Primero se aprovechan los stacks del mismo objeto que no están completos.
    for (let i = 0; i < posiciones.length && cantidadPendiente > 0; i++) {
        let itemActual = posiciones[i].item;
        // Se calcula el espacio disponible en el stack.
        let espacioDisponible = cantidadHastaElMaximo(itemActual);
        if (espacioDisponible > 0) {
            // Math.min() devuelve el menor de los valores recibidos.
            let cantidadAAnadir = Math.min(cantidadPendiente,espacioDisponible);
            itemActual.cantidad = itemActual.cantidad + cantidadAAnadir;
            // Se actualizan las unidades pendientes.
            cantidadPendiente -= cantidadAAnadir;
        }
    }
    // Si todavía quedan unidades, se utilizan los huecos libres.
    if (cantidadPendiente > 0) {
        cantidadPendiente = añadirCantidadAHuecoVacio( nuevoItem,cantidadPendiente);
    }
    //devuelve cantidad de unidades sobrantes
    return cantidadPendiente;
}
//se aconseja añadir cantidadHastaElMaximo y añadirCantidadAHuecoVacio
//buscarItemPorNombre (no solo buscar de case)
//buscar en x e y para uso despues
//cuando usuario añada item pasar todo a minus-mayus aunque muestre luego 1a mayuscula

/*
 Mueve un objeto de una posición a otra.
 Si destino vacío, objeto completo.
Si hay otro stack del mismo objeto, intento combinar las cantidades sin superar el máximo permitido.
 */
function moverObjeto() {

    let filaOrigen = prompt("Introduce la fila de origen (0-3):");
    if (filaOrigen == null || filaOrigen.trim() == "") {//trimp para eliminar espacios en blancoal principio y final
        alert("Operación cancelada.");
        return;
    }
    let columnaOrigen = prompt("Introduce la columna de origen (0-8):");
    if (columnaOrigen == null || columnaOrigen.trim() == "") {
        alert("Operación cancelada.");
        return;
    }
    let filaDestino = prompt("Introduce la fila de destino (0-3):");

    if (filaDestino == null || filaDestino.trim() == "") {
        alert("Operación cancelada.");
        return;
    }

    let columnaDestino = prompt("Introduce la columna de destino (0-8):");

    if (columnaDestino == null || columnaDestino.trim() == "") {
        alert("Operación cancelada.");
        return;
    }

    // Convierto las coordenadas a números.
    filaOrigen = Number(filaOrigen);
    columnaOrigen = Number(columnaOrigen);
    filaDestino = Number(filaDestino);
    columnaDestino = Number(columnaDestino);

    // Compruebo que todas las coordenadas sean enteros.
    if (
        !Number.isInteger(filaOrigen) ||
        !Number.isInteger(columnaOrigen) ||
        !Number.isInteger(filaDestino) ||
        !Number.isInteger(columnaDestino)
    ) {
        alert("Las filas y columnas deben ser números enteros.");
        return;
    }

    //que posiciones existan en la matriz.
    if (
        filaOrigen < 0 || filaOrigen >= inventario.length ||
        filaDestino < 0 || filaDestino >= inventario.length ||
        columnaOrigen < 0 || columnaOrigen >= inventario[0].length ||
        columnaDestino < 0 || columnaDestino >= inventario[0].length
    ) {
        alert("La posición indicada no existe.");
        return;
    }

    // No a  misma posición.
    if (filaOrigen == filaDestino && columnaOrigen == columnaDestino) {
        alert("El origen y el destino son la misma posición.");
        return;
    }
    let itemOrigen = inventario[filaOrigen][columnaOrigen];
    let itemDestino = inventario[filaDestino][columnaDestino];

    // No puede mover objeto desde hueco vacío.
    if (itemOrigen == null) {
        alert("La posición de origen está vacía.");
        return;
    }

    // Si el destino está vacío muevoobjeto completo.
    if (itemDestino == null) {
        inventario[filaDestino][columnaDestino] = itemOrigen;
        inventario[filaOrigen][columnaOrigen] = null;

        alert("Objeto movido correctamente.");
        return;
    }

    // Compruebo que los dos stacks sean del mismo tipo de objeto.
    if (
        itemOrigen.nombre.toLowerCase() == itemDestino.nombre.toLowerCase() &&
        itemOrigen.maxStack == itemDestino.maxStack
    ) {

        let espacioDisponible = cantidadHastaElMaximo(itemDestino);

        // Si el destino está completo, no puedo añadir más 
        if (espacioDisponible == 0) {
            alert("El stack de destino está completo.");
            return;
        }

        // Muevo solo las unidades que caben
        let cantidadAMover = Math.min(
            itemOrigen.cantidad,
            espacioDisponible
        );

        itemDestino.cantidad = itemDestino.cantidad + cantidadAMover;
        itemOrigen.cantidad = itemOrigen.cantidad - cantidadAMover;

        // Si el stack de origen se queda vacío ese hueco.
        if (itemOrigen.cantidad == 0) {
            inventario[filaOrigen][columnaOrigen] = null;
        }

        alert("Se han combinado las cantidades correctamente.");

    } else {
        // No objetos diferentes.
        alert("No puedes combinar objetos de distinto tipo.");
    }
}


function eliminarObjeto() {
    let fila = prompt("Introduce la fila del objeto que quieres eliminar (0-3):");
    if (fila == null || fila.trim() == "") {
        alert("Operación cancelada.");
        return;
    }
    let columna = prompt("Introduce la columna del objeto que quieres eliminar (0-8):");
    if (columna == null || columna.trim() == "") {
        alert("Operación cancelada.");
        return;
    }
    fila = Number(fila);
    columna = Number(columna);
    // Compruebo que las coordenadas sean números enteros.
    if (!Number.isInteger(fila) || !Number.isInteger(columna)) {
        alert("Las filas y columnas deben ser números enteros.");
        return;
    }
    // Compruebo que la posición esté dentro del inventario.
    if (
        fila < 0 || fila >= inventario.length ||
        columna < 0 || columna >= inventario[0].length
    ) {
        alert("La posición indicada no existe.");
        return;
    }
    let item = inventario[fila][columna];
    // No eliminar de  hueco vacío.
    if (item == null) {
        alert("El hueco seleccionado está vacío.");
        return;
    }
    //confirmación antes de eliminar el objeto.
    if (confirm("¿Quieres eliminar " + item.nombre + "?")) {
        inventario[fila][columna] = null;
        alert("Objeto eliminado correctamente.");
    } else {
        alert("No se ha eliminado el objeto.");
    }
}


/*
 Cuenta los huecos vacíos de todo el inventario y de la barra rápida.
 La barra rápida es la primera fila inventario[0].
 */
function contarHuecosLibres() {
    let huecosLibres = 0;
    let huecosLibresBarra = 0;
    for (let fila = 0; fila < inventario.length; fila++) {
        for (let columna = 0; columna < inventario[fila].length; columna++) {
            // Cada posición que contiene null está libre.
            if (inventario[fila][columna] == null) {
                huecosLibres++;
                // Si la fila es la primera, pertenece a la barra rápida.
                if (fila == 0) {
                    huecosLibresBarra++;
                }
            }
        }
    }
    console.log("Huecos libres en todo el inventario: " + huecosLibres);
    console.log("Huecos libres en la barra rápida: " + huecosLibresBarra);
}



//suma las cantidades de todos los stacks de cada objeto aunque esté repartido en varios huecos
//contar las unidades, encontrar la cantidad mayor y mostrar el resultado

function obtenerObjetoMasAbundante() {
    //  Map para guardar el nombre del objeto y su cantidad
    let cantidades = new Map();
    for (let fila = 0; fila < inventario.length; fila++) {
        for (let columna = 0; columna < inventario[fila].length; columna++) {
            // Guarda obj que hay en esta posicion
            let item = inventario[fila][columna];

            // cuenta posiciones que no están vacias.
            if (item != null) {
                //nombre a minúsculas para agrupar objetos iguales.
                let nombre = item.nombre.toLowerCase();
                // Si el objeto ya en Map suma su cantidad.
                if (cantidades.has(nombre)) {//has comprueba si obj ya guardado
                    cantidades.set(nombre, cantidades.get(nombre) + item.cantidad);
                } else {
                    // Si no existe lo guarda con su cantidad 
                    cantidades.set(nombre, item.cantidad);
                }
            }
        }
    }
    // Si Map vacío no contar.
    if (cantidades.size == 0) {
        console.log("El inventario está vacío.");
        return;
    }

    // inicializa a cero.
    let maxima = 0;

    // Recorre cantidades para encontrar la más alta.
    for (let cantidad of cantidades.values()) {
        if (cantidad > maxima) {
            maxima = cantidad;
        }
    }

    // Muestro los objetos que tienen la cantidad máxima.
    for (let [nombre, cantidad] of cantidades) { //corchetes permiten hacer separación directamente
        /*
        for (let pareja of cantidades) {
        let nombre = pareja[0];
        let cantidad = pareja[1];
        */
        if (cantidad == maxima) {
            console.log("el/los objetos mas abundantes son: "+nombre + ": " + cantidad + " unidades");
        }
    }
}

//----------------------------------------------------------------------------------------
/*
// switch para opciones de la aplicacion
let opcion;

do {
    opcion = Number(prompt("1 Mostrar inventario completo.\n" +
        "2 Mostrar barra accesos rápidos\n" +
        "3 Buscar objeto\n" +
        "4 Añadir objeto al inventario\n" +
        "5Mover objeto\n" +
        "6 Eliminar objeto\n" +
        "7 Mostrar huecos libres\n" +
        "8 Mostrar el objeto más abundante\n" +
        "0 Salir\n" +
        "Introduce una opción:"
    ));

    switch (opcion) {
        case 1:
            mostrarInventario();
            break;
        case 2:
            mostrarBarraAccesos();
            break;
        case 3:
            buscarObjeto();
            break;
        case 4:
            anadirObjeto();
            break;
        case 5:
            moverObjeto();
            break;
        case 6:
            eliminarObjeto();
            break;
        case 7:
            contarHuecosLibres();
            break;
        case 8:
            obtenerObjetoMasAbundante();
            break;
        case 0:
            alert("Saliendo del inventario...");
            break;
        default:
            alert("Opción incorreta!");
    }

} while (opcion !== 0)
*/
// Se preparan los formularios antes de abrir el dialog.
botonAbrir.addEventListener("click", () => {
    // Se eliminan los datos introducidos anteriormente.
    formularioAnadir.reset();//restablece los campos de un formulario a sus valores iniciales.
    formularioDatos.reset();
    // Se muestra el primer formulario y se oculta el segundo.
    formularioAnadir.hidden = false;
    formularioDatos.hidden = true;

    dialogAnadir.showModal();
});

// Se cierra el formulario sin modificar el inventario.
botonCancelar.addEventListener("click", () => {
    dialogAnadir.close();
});
// Se cierra el segundo formulario sin modificar el inventario.
botonCancelarDatos.addEventListener("click", () => {
    dialogAnadir.close();
});
/** Se recoge el nombre introducido y se comprueba si el objeto existe en el inventario
depende de resultado se muestran los campos necesarios para continuar con la incorporación del objeto.*/
formularioAnadir.addEventListener("submit", (event) => {
    // Se evita el envío convencional del formulario.
    event.preventDefault();
    // Se recupera el nombre eliminando los espacios de los extremos.
    let nombre = nombreObjeto.value.trim();
    // Se comprueba que el nombre no esté vacío.
    if (nombre == "") {
        return;
    }
    // Se buscan todas las posiciones en las que aparece el objeto.
    let posiciones = buscarItemPorNombre(nombre);
    // Se comprueba si el objeto ya existe.
    if (posiciones.length > 0) {
        // Se recupera el nombre original del objeto.
        nombreSeleccionado.textContent = posiciones[0].item.nombre;
        // Se ocultan los campos que no es necesario solicitar.
        datosObjetoNuevo.hidden = true;
        // Se desactiva la obligatoriedad de estos campos.
        descripcionObjeto.required = false;
        maxStackObjeto.required = false;
    } else {
        // Se controla el nombre del objeto nuevo.
        nombreSeleccionado.textContent =
        nombre.charAt(0).toUpperCase() + nombre.slice(1).toLowerCase();
        // Se muestran los campos necesarios para un objeto nuevo.
        datosObjetoNuevo.hidden = false;
        // Se establece la obligatoriedad de estos campos.
        descripcionObjeto.required = true;
        maxStackObjeto.required = true;
    }
    // Se oculta el primer formulario y se muestra el segundo.
    formularioAnadir.hidden = true;
    formularioDatos.hidden = false;
});
/** Se recogen los datos del segundo formulario y se añaden unidades,guarda cambios y actualiza
 */
formularioDatos.addEventListener("submit", async (event) => {
    // Se evita el envío convencional del formulario.
    event.preventDefault();

    // Se recuperan los datos introducidos en el formulario.
    let nombre = nombreSeleccionado.textContent.trim();
    let descripcion = descripcionObjeto.value.trim();
    let maxStack = Number(maxStackObjeto.value);
    let cantidad = Number(cantidadObjeto.value);

    // Se comprueba que la cantidad sea un número entero positivo.
    if (!Number.isSafeInteger(cantidad) || cantidad <= 0) {
        alert("La cantidad debe ser un número entero mayor que cero.");
        return;
    }
    // Si el objeto es nuevo, se comprueban su descripción y máximo.
    if (buscarItemPorNombre(nombre).length == 0) {
        if (descripcion == "") {
            alert("Se debe introducir una descripción.");
            return;
        }
        if (!Number.isSafeInteger(maxStack) || maxStack <= 0) {
            alert("El máximo debe ser un número entero mayor que cero.");
            return;
        }
    }
    // Se desactiva el botón para evitar varios envíos simultáneos
    const botonAnadir = formularioDatos.querySelector('button[type="submit"]');
    botonAnadir.disabled = true;
    botonCancelarDatos.disabled = true;
    try {
        // Se añaden las unidades utilizando la función de la Entrega 1.
        let cantidadPendiente = anadirObjeto(nombre,descripcion, maxStack,cantidad);
        // Se guardan los cambios en el servidor.
        await guardarInventario();
        // Se cierra el formulario y se actualiza la cuadrícula.
        dialogAnadir.close();
        mostrarInventario();
        // Se informa del resultado de la operación.
        if (cantidadPendiente == 0) {
            mensajeInventario.textContent = "Se han añadido " + cantidad + " unidades de " + nombre + ".";
        } else {
            mensajeInventario.textContent =
                "Unidades añadidas: " +(cantidad - cantidadPendiente)+". Unidades sobrantes: " + cantidadPendiente + ".";
        }
    } catch (error) {
        // Si falla el guardado, se recupera el inventario del servidor.
        await cargarInventario();
        alert("No se pudo guardar el inventario.");
        console.error(error);
    } finally {
        // Se habilitan nuevamente los botones.
        botonAnadir.disabled = false;
        botonCancelarDatos.disabled = false;
    }
});
// Se evita cerrar el formulario con Escape durante el guardado.
dialogAnadir.addEventListener("cancel", (event) => {
    if (botonCancelarDatos.disabled) {
        event.preventDefault();
    }
});
// Se carga el inventario al iniciar la aplicación.
cargarInventario();//ya no menú antiguo,ahora peticion al servidor