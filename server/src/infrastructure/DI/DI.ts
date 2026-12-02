import { AddNewProductUc } from "../../modules/managerial/application/AddNewProdcutUc.js";
import { GetAllProductsUc } from "../../modules/managerial/application/GetAllProductsUc.js";
import { GetProductByIdYc } from "../../modules/managerial/application/GetProductByIdUc.js";
import { ProductController } from "../../modules/managerial/infrastructure/ProductController.js";
import { ProductRepositoryMySQL } from "../../modules/managerial/infrastructure/ProductRepositoryMySQL.js";

// Repositories
const productRepo = new ProductRepositoryMySQL();

// Use Cases
const addNewProductUc = new AddNewProductUc(productRepo);
const getAllProductsUc = new GetAllProductsUc(productRepo);
const getProductById = new GetProductByIdYc(productRepo);

// Controllers
const productController = new ProductController(addNewProductUc, getAllProductsUc, getProductById);

// Exports
export {
    productController
}