/* =========================
   SIMULADOR: TIENDA SIMPLE
   Interacción: Consola + Prompt/Confirm/Alert
   ========================= */

// Constantes (config)
const IVA = 0.22;
const DESCUENTO_UMBRAL = 3000;
const DESCUENTO_PORC = 0.1;

// Array de productos (catálogo)
const productos = [
    { id: 1, nombre: "Auriculares", precio: 1200 },
    { id: 2, nombre: "Mouse", precio: 900 },
    { id: 3, nombre: "Teclado", precio: 1600 },
    { id: 4, nombre: "Webcam", precio: 2200 }
];

// Variables (estado)
let carrito = []; // [{id, nombre, precio, cantidad}]
let total = 0;

/* =========================
   1) ENTRADA DE DATOS
   ========================= */
function solicitarProductoYcantidad() {
    console.clear();
    console.log("=== SIMULADOR DE COMPRA ===");
    console.log("Catálogo disponible:");

    // Bucle: mostrar catálogo
    for (let i = 0; i < productos.length; i++) {
        console.log(`${productos[i].id}. ${productos[i].nombre} - $${productos[i].precio}`);
    }

    let idElegido = Number(prompt(
        "Ingresá el ID del producto que querés agregar:\n" +
        productos.map(p => `${p.id}. ${p.nombre} - $${p.precio}`).join("\n")
    ));

    // Validación básica (condicional)
    while (!Number.isFinite(idElegido) || !existeProducto(idElegido)) {
        alert("ID inválido. Probá nuevamente.");
        idElegido = Number(prompt("Ingresá un ID válido (ej: 1, 2, 3, 4):"));
    }

    let cantidad = Number(prompt("Ingresá la cantidad (1 a 10):"));

    while (!Number.isFinite(cantidad) || cantidad < 1 || cantidad > 10) {
        alert("Cantidad inválida. Debe ser un número entre 1 y 10.");
        cantidad = Number(prompt("Ingresá la cantidad (1 a 10):"));
    }

    return { idElegido, cantidad };
}

/* =========================
   2) PROCESAMIENTO
   ========================= */
function agregarAlCarrito(idElegido, cantidad) {
    const producto = obtenerProductoPorId(idElegido);

    // Buscar si ya existe en carrito
    const indexEnCarrito = carrito.findIndex(item => item.id === idElegido);

    if (indexEnCarrito !== -1) {
        carrito[indexEnCarrito].cantidad += cantidad;
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: cantidad
        });
    }

    console.log(`Agregado: ${producto.nombre} x${cantidad}`);
}

function calcularTotales() {
    let subtotal = 0;

    for (let i = 0; i < carrito.length; i++) {
        subtotal += carrito[i].precio * carrito[i].cantidad;
    }

    const descuento = subtotal >= DESCUENTO_UMBRAL ? subtotal * DESCUENTO_PORC : 0;
    const baseImponible = subtotal - descuento;
    const impuesto = baseImponible * IVA;
    const totalFinal = baseImponible + impuesto;

    return { subtotal, descuento, impuesto, totalFinal };
}

/* =========================
   3) SALIDA (RESULTADOS)
   ========================= */
function mostrarResumen() {
    console.log("\n=== CARRITO ===");

    if (carrito.length === 0) {
        console.log("Tu carrito está vacío.");
        alert("No agregaste productos. Fin del simulador.");
        return;
    }

    for (let i = 0; i < carrito.length; i++) {
        const item = carrito[i];
        console.log(`- ${item.nombre} | $${item.precio} x${item.cantidad} = $${item.precio * item.cantidad}`);
    }

    const totales = calcularTotales();

    console.log("\n=== TOTALES ===");
    console.log(`Subtotal: $${totales.subtotal.toFixed(2)}`);
    console.log(`Descuento: $${totales.descuento.toFixed(2)} ${totales.descuento > 0 ? "(aplicado)" : "(no aplica)"}`);
    console.log(`IVA (${(IVA * 100).toFixed(0)}%): $${totales.impuesto.toFixed(2)}`);
    console.log(`TOTAL: $${totales.totalFinal.toFixed(2)}`);

    alert(
        "Resumen de tu compra:\n\n" +
        `Subtotal: $${totales.subtotal.toFixed(2)}\n` +
        `Descuento: $${totales.descuento.toFixed(2)}\n` +
        `IVA: $${totales.impuesto.toFixed(2)}\n` +
        `TOTAL: $${totales.totalFinal.toFixed(2)}\n\n` +
        "Revisá la consola para ver el detalle."
    );
}

/* =========================
   FUNCIONES AUXILIARES
   ========================= */
function existeProducto(id) {
    return productos.some(p => p.id === id);
}

function obtenerProductoPorId(id) {
    return productos.find(p => p.id === id);
}

function reiniciarSimulador() {
    carrito = [];
    total = 0;
    console.clear();
}

/* =========================
   FLUJO PRINCIPAL (INVOCACIÓN)
   ========================= */
function ejecutarSimulador() {
    reiniciarSimulador();

    const iniciar = confirm(
        "Bienvenido/a al simulador de compra.\n\n" +
        "Vas a elegir productos por ID y cantidad.\n" +
        "La consola mostrará el detalle.\n\n" +
        "¿Deseás comenzar?"
    );

    if (!iniciar) {
        console.log("El usuario canceló el simulador.");
        alert("Simulador cancelado.");
        return;
    }

    let seguir = true;

    while (seguir) {
        const { idElegido, cantidad } = solicitarProductoYcantidad();
        agregarAlCarrito(idElegido, cantidad);

        seguir = confirm("¿Querés agregar otro producto?");
    }

    mostrarResumen();
}

// Ejecutar al cargar
ejecutarSimulador();
