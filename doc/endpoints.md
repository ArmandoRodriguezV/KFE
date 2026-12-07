# ENDPOINTS

### Módulo de productos (Product) 
| Método | Endpoint | Descripción
|-|-|-|
| POST | /product/add | Añade nuevos productos
| GET | /product/all | Obtiene todos los productos
| GET | /product/find?id=(id) | Busca un producto a partir de su ID |

### Módulo de órdenes (Order)

| Método | Endpoint | Descripción |
|---|---|---|
| POST | /order/create | Crea una nueva orden |
| GET | /order/all?page=1&limit=1| Obtiene todas las órdenes |
| POST | /order/add-product | Añade un producto a una orden |
| PUT | /order/update-product | Actualiza la cantidad de un producto dentro de una orden |
| GET | /order/acount?id=(id) | Genera la cuenta final de una orden a partir de su ID |