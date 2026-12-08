# ENDPOINTS

## Módulo de productos (Product)

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/product/add` | Añade un nuevo producto |
| GET | `/product/all` | Obtiene todos los productos |
| GET | `/product/find?id=(id)` | Busca un producto a partir de su ID |
| PUT | `/product/update-product` | Actualiza la información de un producto |

## Módulo de órdenes (Order)

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/order/create` | Crea una nueva orden |
| GET | `/order/all?page=1&limit=10` | Obtiene todas las órdenes con paginación |
| GET | `/order/order?id=(id)` | Obtiene una orden a partir de su ID |
| POST | `/order/add-product` | Añade un producto a una orden |
| PUT | `/order/update-product` | Actualiza la cantidad de un producto dentro de una orden |
| GET | `/order/acount?id=(id)` | Genera la cuenta final de una orden a partir de su ID |
| PATCH | `/order/update-state` | Actualiza el estado de una orden |
| GET | `/order/order-detail?id=(id)` | Obtiene los detalles de los productos pertenecientes a una orden |

## Módulo de Dashboard (Dashboard)

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/dashboard/ranking` | Obtiene el ranking de los tres productos más vendidos |
| GET | `/dashboard/date` | Obtiene información de ventas correspondiente a una fecha |
| GET | `/dashboard/history` | Obtiene el historial de ventas de los productos |

---
