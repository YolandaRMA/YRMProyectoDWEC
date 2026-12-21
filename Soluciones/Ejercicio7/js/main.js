// Ejercicio 7 · La taquilla
// En cada article.venta multiplica el número de entradas de b.cantidad por el precio unitario de data-precio. Ignora las ventas con clase .anulada.
// Escribe la suma en #caja con dos decimales y punto decimal. El símbolo del euro ya está en el HTML.
function calcularCaja() {
    let total = 0;
    for (const venta of document.querySelectorAll('.venta:not(.anulada)')) {
        const cantidad = Number(venta.querySelector('.cantidad').textContent);
        total += cantidad * Number(venta.dataset.precio);
    }
    document.querySelector('#caja').textContent = total.toFixed(2);
}

// Código proporcionado. No lo modifiques.
calcularCaja();
