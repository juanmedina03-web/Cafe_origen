# Analítica Café Origen

Motor de analítica de ventas en Node.js para Café Origen. Procesa registros de ventas por ciudad, producto y fecha, genera reportes consolidados y escala hasta **100.000+ registros** sin ciclos cuadráticos (`O(n²)`).

## Estructura del proyecto

```text
├── src/
│   ├── analitica.js    # Funciones de cálculo y agregación
│   ├── catalogo.js     # Catálogo de productos y precios de referencia
│   ├── datos.js        # Dataset base (12 ventas de prueba)
│   ├── explorador.js   # Pruebas rápidas y exploración inicial
│   ├── generador.js    # Generador sintético de ventas a escala
│   ├── pruebas.js      # Casos borde (dataset completo, 1 venta, vacío)
│   ├── reporte.js      # Reporte principal en consola
│   └── verificar.js    # Comparación entre versiones con ciclo y métodos de arreglo
├── RENDIMIENTO.md      # Complejidades, comparativa v0.1 vs v1.0 y proyección
├── bitacora.md         # Diccionario de datos y notas de desarrollo
└── README.md

#Bash
# Reporte principal (dataset base)
node src/reporte.js

# Reporte con datos sintéticos (una vez integrado el argumento en reporte.js)
node src/reporte.js 10000
node src/reporte.js 100000

# Pruebas de casos borde
node src/pruebas.js

# Verificación ciclo vs. métodos de arreglo
node src/verificar.js