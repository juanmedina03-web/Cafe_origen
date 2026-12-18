# Bitácora

## Resumen
- **CAFE_ORIGEN:** 
- **Juan Pablo Medina Quiñones:** 
- **entrega 18 de diciembre 2026** 


## Diccionario de datos

| Propiedad | Tipo   | Significado |
|-----------|--------|-------------|
| id        | number | Identificador numérico único de la venta (1 a 12) |
| fecha     | string | Fecha de la venta en formato ISO  |
| cliente   | string | Identificador único del cliente |
| producto  | string | Nombre o referencia del producto vendido |
| ciudad    | string | Ciudad donde se registró la venta |
| cantidad  | number | Unidades vendidas en el registro |
| precio    | number | Valor unitario del producto en COP |

> Nota de normalización: `.trim().toLowerCase()` limpia espacios y mayúsculas, pero no elimina tildes; conviene unificar criterios al comparar nombres de ciudad (`"Bogotá"` / `"bogota"`) o aplicar `normalize("NFD")` si buscas equivalencia sin acentos.