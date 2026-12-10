/*
Se crea un servidor HTTP mediante Node.js que permite
cargar y guardar los datos del inventario en un archivo JSON
y servir los recursos necesarios para la aplicación.
 */

import http from "node:http";
import { readFile, writeFile, rename } from "node:fs/promises";
// Se establecen las rutas del archivo JSON y del archivo temporal.
const RUTA_INVENTARIO = new URL("./inventario.json", import.meta.url);
const RUTA_TEMPORAL = new URL("./inventario.tmp", import.meta.url);
// Se lee el archivo JSON y se convierte su contenido a JavaScript.
let inventario = JSON.parse(await readFile(RUTA_INVENTARIO, "utf-8"));
/*
Se crea el inventario inicial de 4 filas y 9 columnas.
Se conservan los objetos y posiciones de la Entrega1.
 */
function inicializarInventario() {
    let inventarioInicial = Array(4).fill(null).map(() => Array(9).fill(null));
    inventarioInicial[0][0] = {
        nombre: "Piedra",
        descripcion: "Arma de piedra",
        cantidad: 32,
        maxStack: 64
    };

    inventarioInicial[0][1] = {
        nombre: "Antorcha",
        descripcion: "Utensilio para alumbrar",
        cantidad: 20,
        maxStack: 64
    };

    inventarioInicial[1][3] = {
        nombre: "Manzana",
        descripcion: "Alimento",
        cantidad: 10,
        maxStack: 64
    };

    inventarioInicial[2][4] = {
        nombre: "Espada de diamante",
        descripcion: "Arma",
        cantidad: 1,
        maxStack: 1
    };
    inventarioInicial[3][2] = {
        nombre: "Pico de hierro",
        descripcion: "Herramienta",
        cantidad: 1,
        maxStack: 1
    };

    return inventarioInicial;
}
/*
Se guarda el inventario en un archivo temporal y posteriormente
se sustituye el archivo JSON original.
 */
async function guardarInventario(datosInventario) {
    await writeFile( //escribe los datos en el archivo temporal
        RUTA_TEMPORAL,
        JSON.stringify(datosInventario, null, 2),//convierte matriz  a texto json
        "utf-8"
    );
    await rename(RUTA_TEMPORAL, RUTA_INVENTARIO);//sustituye original por el tempora
}

// Se comprueba si el archivo JSON contiene únicamente un objeto vacío.
// En ese caso, se genera y se guarda el inventario inicial.
if (inventario !== null &&
    !Array.isArray(inventario) &&
    typeof inventario === "object" &&
    Object.keys(inventario).length === 0) {
    inventario = inicializarInventario();
    await guardarInventario(inventario);
    console.log("Inventario inicial generado correctamente.");
}

/*
Se envían los datos al cliente en formato JSON.
res Respuesta que envía el servidor.
datos Datos del inventario.
 */
function responderJSON(res, datos) {
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Cache-Control", "no-store");
    res.end(JSON.stringify(datos));
}

// Se establecen los recursos disponibles y sus tipos de contenido.
const RECURSOS = {
    "/": ["index.html", "text/html"],
    "/index.html": ["index.html", "text/html"],
    "/CSS/style.css": ["CSS/style.css", "text/css"],
    "/JS/script.js": ["JS/script.js", "text/javascript"]
};

/*
Se recuperan los datos enviados por el cliente mediante POST.
req Petición recibida por el servidor.
Devuelve los datos recibidos convertidos a JavaScript.
 */
async function recibirDatos(req) {
    let contenido = "";
    req.setEncoding("utf-8");
    // Se reciben y concatenan los fragmentos de la petición.
    for await (const fragmento of req) {
        contenido += fragmento;
    }
    return JSON.parse(contenido);
}
// Se crea el servidor HTTP.
// req contiene la petición del cliente y res la respuesta del servidor.
const SERVIDOR = http.createServer(async (req, res) => {
    // Se obtiene la ruta de la petición sin sus posibles parámetros.
    const RUTA = req.url.split("?")[0];

    // Se devuelven los datos del inventario  GET
    if (RUTA === "/inventario" && req.method === "GET") {
        return responderJSON(res, inventario);
    }
    // Se recibe el inventario actualizado mediante POST
    if (RUTA === "/inventario" && req.method === "POST") {
        try {
            // Se recuperan los datos enviados por el cliente
            const datosInventario = await recibirDatos(req);
            // Se comprueba que el inventario tenga 4 filas y 9 columnas
            if (!Array.isArray(datosInventario) ||
                datosInventario.length !== 4 ||
                !datosInventario.every(fila =>
                    Array.isArray(fila) && fila.length === 9)) {
                res.statusCode = 400;
                return res.end("Inventario no válido.");
            }
            // Se comprueba que los datos de las casillas ocupadas sean correctos (comprobacion de ia)
            for (const fila of datosInventario) {
                for (const item of fila) {
                    if (item !== null &&
                        (typeof item !== "object" ||
                        typeof item.nombre !== "string" ||
                        item.nombre.trim() === "" ||
                        typeof item.descripcion !== "string" ||
                        item.descripcion.trim() === "" ||
                        !Number.isSafeInteger(item.cantidad) ||
                        !Number.isSafeInteger(item.maxStack) ||
                        item.cantidad <= 0 ||
                        item.maxStack <= 0 ||
                        item.cantidad > item.maxStack)) {
                        res.statusCode = 400;
                        return res.end("Objeto no válido.");
                    }
                }
            }
            // Se guardan los cambios en el archivo JSON.
            await guardarInventario(datosInventario);
            // Se actualiza el inventario del servidor después de guardarlo.
            inventario = datosInventario;
            // Se devuelve el inventario actualizado al cliente.
            return responderJSON(res, inventario);
        } catch (error) {
            res.statusCode = 500;
            console.error(error);
            return res.end("No se pudo guardar el inventario.");
        }
    }
    // Se comprueba que el método y el recurso solicitado sean válidos.
    if (req.method !== "GET" || !Object.hasOwn(RECURSOS, RUTA)) {
        res.statusCode = 404;
        return res.end("Recurso no encontrado");
    }
    // Se obtiene el nombre del archivo y su tipo de contenido.
    const [ARCHIVO, TIPO] = RECURSOS[RUTA];

    try {
        // Se obtiene la ruta del archivo solicitado.
        const RUTA_ARCHIVO = new URL("./" + ARCHIVO, import.meta.url);
        // Se lee el contenido del archivo.
        const CONTENIDO = await readFile(RUTA_ARCHIVO);
        // Se establece el tipo de contenido y se envía al cliente.
        res.setHeader("Content-Type", TIPO + "; charset=utf-8");
        res.end(CONTENIDO);
    } catch {
        res.statusCode = 500;
        res.end("Error al leer el archivo");
    }
});
// Se inicia el servidor local en el puerto 3000.
SERVIDOR.listen(3000, "127.0.0.1", () => {

    console.log("http://127.0.0.1:3000/");
});