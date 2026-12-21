import http from "node:http";
import { readFile, writeFile, rename } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const recursos = new Map([
    ["/", ["index.html", "text/html"]],
    ["/index.html", ["index.html", "text/html"]],
    ["/medidas.html", ["medidas.html", "text/html"]],
    ["/taquillas.json", ["taquillas.json", "application/json"]],
    ["/style.css", ["style.css", "text/css"]],
    ["/js/main.js", ["js/main.js", "text/javascript"]],
    ["/js/inicio.js", ["js/inicio.js", "text/javascript"]],
    ["/img/t0.svg", ["img/t0.svg", "image/svg+xml"]],
    ["/img/t1.svg", ["img/t1.svg", "image/svg+xml"]],
    ["/img/t2.svg", ["img/t2.svg", "image/svg+xml"]]
]);

// Guardado proporcionado. Cada operación parte de la última versión del archivo.
const archivoTaquillas = fileURLToPath(new URL("./taquillas.json", import.meta.url));
let colaGuardado = Promise.resolve();

async function guardarCambio({ code, previous, next }) {
    const taquillas = JSON.parse(await readFile(archivoTaquillas, "utf8"));
    const taquilla = taquillas.find((item) => item.code === code);
    if (!taquilla) return { estado: 404, mensaje: "Taquilla desconocida." };
    if (taquilla.bagCount !== previous) {
        return { estado: 409, mensaje: "La ocupación ha cambiado. Recarga la página." };
    }
    const maximo = { "Pequeña": 1, "Mediana": 2, "Grande": 3 }[taquilla.size];
    if (previous === 0 && (!Number.isInteger(maximo) || next > maximo)) {
        return { estado: 400, mensaje: "La cantidad supera la capacidad de la taquilla." };
    }
    taquilla.bagCount = next;
    const temporal = archivoTaquillas + ".tmp";
    await writeFile(temporal, JSON.stringify(taquillas, null, 4) + "\n", "utf8");
    await rename(temporal, archivoTaquillas);
    return { estado: 200, taquillas };
}

async function recibirCambio(peticion, respuesta) {
    if (peticion.headers["content-type"]?.split(";")[0] !== "application/json") {
        respuesta.writeHead(415).end("Se requiere JSON.");
        return;
    }
    const partes = [];
    let longitud = 0;
    for await (const parte of peticion) {
        longitud += parte.length;
        if (longitud > 4096) {
            respuesta.writeHead(413).end("Petición demasiado larga.");
            return;
        }
        partes.push(parte);
    }
    let cambio;
    try {
        cambio = JSON.parse(Buffer.concat(partes).toString("utf8"));
    } catch {
        respuesta.writeHead(400).end("JSON incorrecto.");
        return;
    }
    if (!cambio || typeof cambio.code !== "string" ||
        !Number.isSafeInteger(cambio.previous) || cambio.previous < 0 ||
        !Number.isSafeInteger(cambio.next) ||
        (cambio.previous === 0 ? cambio.next < 1 : cambio.next !== 0)) {
        respuesta.writeHead(400).end("Cambio de ocupación incorrecto.");
        return;
    }
    const tarea = colaGuardado.then(() => guardarCambio(cambio));
    colaGuardado = tarea.catch(() => {});
    const resultado = await tarea;
    if (resultado.estado !== 200) {
        respuesta.writeHead(resultado.estado).end(resultado.mensaje);
        return;
    }
    respuesta.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    respuesta.end(JSON.stringify(resultado.taquillas));
}

const servidor = http.createServer(async (peticion, respuesta) => {
    const ruta = peticion.url.split("?")[0];
    if (ruta === "/ocupacion" && peticion.method === "POST") {
        try {
            await recibirCambio(peticion, respuesta);
        } catch (error) {
            console.error(error.message);
            respuesta.writeHead(500).end("Error al guardar la ocupación.");
        }
        return;
    }
    const recurso = recursos.get(ruta);
    if (peticion.method !== "GET" || !recurso) {
        respuesta.writeHead(404);
        respuesta.end("Recurso no encontrado");
        return;
    }
    const [archivo, tipo] = recurso;
    try {
        const contenido = await readFile(new URL(archivo, import.meta.url));
        respuesta.writeHead(200, {
            "Content-Type": tipo + "; charset=utf-8",
            "Cache-Control": "no-store"
        });
        respuesta.end(contenido);
    } catch (error) {
        console.error(error.message);
        respuesta.writeHead(500);
        respuesta.end("Error al leer el archivo");
    }
});

servidor.listen(3000, "127.0.0.1", () => {
    console.log("Abre http://127.0.0.1:3000/ para consultar las taquillas.");
});
