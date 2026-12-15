const cantidad = 12;
let porcentajeDescuento = 0;
const tipo = cantidad >= 10 ? "mayorista" : "al detal";
let stock = 50;
const ventaDiaria = 5;
const precio = 8500;
let totalVendido = 0;
let subtotal = (precio, cantidad) => precio * cantidad;
const formatearMoneda = (valor) => `$${valor}`;
if  (cantidad >= 10) {
    porcentajeDescuento = 0.15;
} else if (cantidad >= 5) {
    porcentajeDescuento = 0.10;
} else{
    porcentajeDescuento = 0;
}

console.log(`Cantidad: ${cantidad} | Porcentaje de descuento: ${porcentajeDescuento * 100}% | Tipo de cliente: ${tipo}`);

for (let i = 1; i <= 7; i++) {
    if (stock <= ventaDiaria) {
        console.log(`Día ${i}: Stock agotado ¡Hay que reabastecer!`);
        break;
    }
    stock -= ventaDiaria;
    totalVendido += ventaDiaria;
    console.log(`Día ${i}: Ventas realizadas: ${ventaDiaria}, Stock restante: ${stock}`);
}

console.log(`Total vendido en la semana: ${totalVendido}`);
console.log(`Subtotal de la venta: ${subtotal(precio, totalVendido)}`);
console.log(`Subtotal formateado: ${formatearMoneda(subtotal(precio, totalVendido))}`);
