# RENDIMIENTO.md — Analítica Café Origen

## Resumen ejecutivo

La versión **v1.0** elimina las recorridas cuadráticas y los cálculos redundantes de la línea base **v0.1**, reemplazándolos por tablas de búsqueda y conteo (`Set` y `Map`), agrupación previa por fecha, ventana deslizante y ordenamiento con dos punteros. El objetivo de entrega es sostener el reporte completo (`node src/reporte.js 100000`) en pocos segundos con cero funciones `O(n²)`.

## Complejidad por función

| Función | Módulo | Complejidad temporal | Complejidad espacial | Estrategia / Notas |
| :--- | :--- | :--- | :--- | :--- |
| `valorVenta` | `src/analitica.js` | $O(1)$ | $O(1)$ | Producto directo cantidad × precio |
| `totalVendido` / `totalVendidoM` | `src/analitica.js` | $O(n)$ | $O(1)$ | Acumulación en una pasada |
| `unidadesVendidas` / `unidadesVendidasM` | `src/analitica.js` | $O(n)$ | $O(1)$ | Suma directa de unidades |
| `ventaMayor` | `src/analitica.js` | $O(n)$ | $O(1)$ | Máximo en recorrido lineal |
| `ticketPromedio` | `src/analitica.js` | $O(n)$ | $O(1)$ | Promedio sobre ventas válidas |
| `ventasPorCiudad` / `ventasPorCiudadM` | `src/analitica.js` | $O(n)$ | $O(1)$ | Normalización `trim().toLowerCase()` |
| `totalPorCiudad` / `totalPorCiudadM` | `src/analitica.js` | $O(n)$ | $O(c)$ | Diccionario por ciudad ($c$ ciudades) |
| `unidadesPorProductoM` | `src/analitica.js` | $O(n)$ | $O(p)$ | Acumulador por producto ($p$ productos) |
| `topProductosPorValorM` | `src/analitica.js` | $O(n + p \log p)$ | $O(p)$ | Agregación lineal + ordenamiento del top |
| `ventasDelDia` | `src/analitica.js` | $O(n)$ | $O(d)$ | Filtro por fecha ($d$ registros del día) |
| `clientesRecurrentesSet` | Optimización v1.0 | $O(n)$ | $O(u)$ | `Set` de vistos y `Set` de recurrentes ($u$ clientes) |
| `productoEstrellaPorCiudad` | Optimización v1.0 | $O(n)$ | $O(c \cdot p)$ | `Map` anidado de frecuencias por ciudad |
| `comboRegalo` | Optimización v1.0 | $O(n)$ | $O(n)$ | `Map` de complementos en una pasada |
| `primerClienteUnico` | Optimización v1.0 | $O(n)$ | $O(u)$ | Conteo en `Map` + segunda pasada lineal |
| `mejorSemana` | Optimización v1.0 | $O(n)$ | $O(d)$ | Agrupación diaria + ventana deslizante ($k = 7$) |
| `parMasCercano` | Optimización v1.0 | $O(n \log n)$ | $O(n)$ | Copia ordenada + dos punteros |

## Comparativa v0.1 vs. v1.0

Completa las celdas con las capturas reales de `console.time` en tu máquina antes del commit final (sin estimaciones inventadas en la entrega):

| Escenario | v0.1 (línea base) | v1.0 (optimizada) | Mejora / Observación |
| :--- | :--- | :--- | :--- |
| 12 ventas (Día 1) | `<registrar ms>` | `<registrar ms>` | Verificación funcional y casos borde |
| 10.000 ventas | `<registrar ms>` | `<registrar ms>` | Sin bucles anidados en el reporte |
| 100.000 ventas | `<registrar ms>` | `<registrar ms>` | Meta de entrega: `< 5 s` |

## Proyección a 1.000.000 de ventas

Calcula la proyección a partir de tu medición real de **100.000 ventas** en **v1.0**:

- **Componentes lineales** ($O(n)$): escalan aproximadamente $\times 10$ respecto a 100.000 registros.
- **Componente con ordenamiento** ($O(n \log n)$): escala ligeramente por encima de $\times 10$ según el factor $\frac{1{,}000{,}000 \log_2(1{,}000{,}000)}{100{,}000 \log_2(100{,}000)}$.
- **Fórmula de registro:** `tiempo_proyectado_1M ≈ tiempo_real_100k * 10` (anotar en `bitacora.md` si el cuello de botella pasa a ser la generación en memoria de `generarVentas`).

## Cómo medir sin alterar el código

```bash
node -e 'const t="Reporte"; console.time(t); require("./src/reporte.js"); console.timeEnd(t);'
node src/reporte.js 10000
node src/reporte.js 100000