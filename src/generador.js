const {valorVenta, totalVendido, ventaMayor, ticketPromedio, ventasPorCiudad,unidadesVendidas, totalVendidoM, unidadesVendidasM, ventasPorCiudadM} = require('./analitica.js')
const ventas = require('./datos.js')
const productos = [
    {nombre:"Origen Huila 500 g", precio:42000},
    {nombre:"Origen Nariño 250 g", precio:26000},
    {nombre:"Prensa francesa", precio:95000},
    {nombre:"Origen Sierra 500 g", precio:45000},
    {nombre:"Molino manual", precio: 120000}
];

const contador = {operaciones: 0};

const ciudades = ["Medellín", "Bogotá","cali","pereira"];

function aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function elegir(lista) {
    const posicion = aleatorio(0, lista.length - 1);
    return lista[posicion];
}

function generarVentas (n) {
    const totalClientes = Math.max(1,Math.floor(n/3))
    const ventas = []
    for(let i = 1; i <= n; i++){
        const producto = elegir(productos);
        ventas.push({
            id: i,
            fecha: `2026-09-${String(aleatorio(1,30)).padStart(2, "0")}`,
            cliente: `C${aleatorio(1, totalClientes)}`,
            producto: producto.nombre,
            ciudad: elegir(ciudades),
            cantidad: aleatorio(1, 5),
            precio: producto.precio
        });
    }
    return ventas;
}

function valorMayorI(ventas, contador){
    let mayor = null;
    for(const venta of ventas){
        contador.operaciones++;
        contador.operaciones++;
        if(mayor === null || valorVenta(venta) > valorVenta(mayor)){
            mayor = venta;
        }
    }
    return mayor;
}

function totalVendidoI(ventas, contador){
    let total = 0;
    for(const venta of ventas){
        contador.operaciones++;
        total = total + valorVenta(venta);
    }
    return total;
}

function totalCiudadI(ventas, ciudad, contador){
    let total = 0;
    const buscada = ciudad.trim().toLowerCase();
    for(const venta of ventas){
        contador.operaciones++;
        if(venta.ciudad.trim().toLowerCase() === buscada ){
            total+=valorVenta(venta);
        } 
    }
    return total;
}

console.log(totalVendidoI(ventas, contador), "total vendido con iteración");
console.log(contador.operaciones, "operaciones para totalVendidoI");