const ventas = require('./datos.js');
const {valorVenta, totalVendido, ventaMayor, ticketPromedio, ventasPorCiudad} = require('./analitica.js');

console.log("las ventas en la ciudad de medellin son: $",ventasPorCiudad(ventas, "bogotá"))
// Desactivado: promedio de ticket redondeado
// Desactivado: registro con mayor monto

// Pruebas puntuales desactivadas: monto de la primera venta y de la venta con cantidad cero


// Resumen desactivado: total de filas, primer/último registro y producto de la fila 4
// Vista tabular desactivada de ventas