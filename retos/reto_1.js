const nombre = "Cuaderno argollado";
const precio = 8500;
let stock = 12;
const disponible = true;
const cantidad = 3;
const esClienteFrecuente = true;
const envioGratis = esClienteFrecuente || total >= 50000 ? true : false;

let subtotal = precio * cantidad;
let iva = Math.round(subtotal * 0.19);
let total = subtotal + iva;

const tipo = cantidad >= 10 ? "mayorista" : "al detal";

console.log(`Producto: ${nombre}`);
console.log(`Precio: $${precio}`);
console.log(`Stock: ${stock}`);
console.log(`Tipo de dato: ${typeof(nombre)}`);
console.log(`Tipo de dato: ${typeof(precio)}`);
console.log(`Tipo de dato: ${typeof(disponible)}`);
console.log(`Disponible: ${disponible}`);
console.log(`Cantidad: ${cantidad}`);
console.log(`Subtotal: $${subtotal}`);
console.log(`IVA: $${iva}`);
console.log(`Total: $${total}`);
stock -= cantidad;
console.log(`Stock actualizado: ${stock}`);
console.log(`Cajas completas: ${Math.floor(stock / 5)}`);
console.log(`Cuadernos sueltos: ${stock % 5}`);
console.log(`Envío gratis: ${envioGratis}`);

/**Comentarios 
    "5" + 3 = "53" (Se concatena el número 3 al string "5")
    "5" * 3 = 15 (Se multiplica el string "5" por el número 3)
    "8500" === 8500 = false (Se compara un string con un número, son de tipos diferentes es comparacion estricta)
*/

console.log(`"5" + 3 = ${"5" + 3}`);
console.log(`"5" * 3 = ${"5" * 3}`);
console.log(`"8500" === 8500 = ${"8500" === 8500}`);

if (cantidad >= 10) {
  console.log("Mayorista");
} else if (cantidad >= 5) {
  console.log("Mediana");
} else {
  console.log("Detal");
}

console.log(`Tipo de cliente: ${tipo}`);