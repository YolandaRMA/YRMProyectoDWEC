// Código proporcionado. El servidor guarda los cambios en taquillas.json.
function preguntarCantidad(taquilla) {
    const maximo = { "Pequeña": 1, "Mediana": 2, "Grande": 3 }[taquilla.size];
    const dialogo = document.querySelector("#ocupacionDialog");
    const select = dialogo.querySelector("#cantidad");
    dialogo.querySelector("#capacidad").textContent =
        "Taquilla " + taquilla.code + " · " + taquilla.size + " · Máximo de " +
        maximo + (maximo === 1 ? " maleta" : " maletas");

    select.replaceChildren();
    for (let n = 1; n <= maximo; n++) {
        select.add(new Option(String(n), String(n)));
    }

    return new Promise((resolver) => {
        dialogo.returnValue = "";
        dialogo.addEventListener("close", () => {
            const n = Number(select.value);
            const valido = Number.isInteger(n) && n >= 1 && n <= maximo;
            resolver(dialogo.returnValue === "confirmar" && valido ? n : null);
        }, { once: true });
        dialogo.showModal();
    });
}

async function iniciar() {
    const aviso = document.querySelector("#aviso");
    let taquillas;
    try {
        const respuesta = await fetch("./taquillas.json");
        if (!respuesta.ok) throw new Error("No se pudo leer taquillas.json.");
        taquillas = await respuesta.json();
    } catch (error) {
        aviso.textContent = "Desde Ejercicio2 ejecuta npm start y abre http://127.0.0.1:3000/. Revisa taquillas.json.";
        return;
    }

    function actualizarPantalla() {
        pintarTaquillas(taquillas);
        resumirZonas();
        listarOcupadas();
    }

    actualizarPantalla();

    let guardando = false;
    document.querySelector("#zonas").addEventListener("click", async (evento) => {
        if (guardando) return;
        const button = evento.target.closest("button.ocupar, button.liberar");
        if (!button) return;

        const article = button.closest("article.taquilla");
        if (!article) return;
        const taquilla = taquillas.find(item => item.code === article.id);
        if (!taquilla) return;

        let cantidad = 0;
        if (button.classList.contains("ocupar")) {
            cantidad = await preguntarCantidad(taquilla);
            if (cantidad === null) return;
        }

        const cambio = {
            code: taquilla.code,
            previous: taquilla.bagCount,
            next: cantidad
        };

        guardando = true;
        aviso.textContent = "";
        try {
            const respuesta = await fetch("./ocupacion", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(cambio)
            });
            if (!respuesta.ok) throw new Error(await respuesta.text());
            taquillas = await respuesta.json();
        } catch (error) {
            aviso.textContent = "No se pudo guardar el cambio. " + error.message;
            return;
        } finally {
            guardando = false;
        }
        actualizarPantalla();
        document.getElementById(cambio.code)?.querySelector("button")?.focus();
    });
}

iniciar();
