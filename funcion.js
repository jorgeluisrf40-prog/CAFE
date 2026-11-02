function calcularPrecio(precioUnitario, cantidad) 
{

    return precioUnitario * cantidad;

}
console.log (calcularPrecio(5,2));
console.log (calcularPrecio(8,5));
console.log (calcularPrecio(9,5));
// una funcion que decide
function puedeReservar(cantidad) {
    if (cantidad<=2) {
        return true;
    } else {
       return false;

    }

}
function puedeReservar(cantidad = 3) {
    if (cantidad > 0 && cantidad <= 2) {
        return `Cantidad: ${cantidad} - Reservado`;
    } else {
        return `Cantidad: ${cantidad} - No reservado`;
    }
}

console.log(puedeReservar(2));
console.log(puedeReservar(3));
console.log(puedeReservar(0));

