import type { Product } from "../models/Product.js";

export interface ProductRepository {
    addNewProduct(product: Product): Promise<void>;
    getProductById(id: number): Promise<Product>;
    getAllProducts(): Promise<Product[]>;
    updateProduct(id: number, field: string, data: any): Promise<void>;
}
