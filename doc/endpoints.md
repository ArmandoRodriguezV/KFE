# ENDPOINTS

### Módulo de productos (Product) 
| Método | Endpoint | Descripción
|-|-|-|
| POST | /product/add | Añade nuevos productos
| GET | /product/all | Obtiene todos los productos
| GET | /product/find?id=(id) | Busca un producto a partir de su ID |

### Modulo de usuarios (User)
| Método | Endpoint | Descripción |
|-|-|-|
|POST| /user/login | Le da accessos a un usuario en especifico a partir de un token |
|POST| /user/register | Genera un usuario nuevo|
|GET| /user/find?username=(username) | Regresa información de un usuario |
|DELETE| /user/logout | Cierra la sesión del usuario |