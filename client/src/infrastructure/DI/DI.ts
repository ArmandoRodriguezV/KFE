import { GetAllProductsUc } from "../../application/product/GetAllProductsUc";
import { ProductRepositoryImpl } from "../modules/product/ProductRepositoryImpl";

// repositories
const productRepo = new ProductRepositoryImpl();

// Use cases
// == Products ==
const getAllProductsUc = new GetAllProductsUc(productRepo);

export const modules = {
    product: {
        getAllProductsUc
    }
}