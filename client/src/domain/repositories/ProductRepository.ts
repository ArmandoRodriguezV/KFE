import type { ApiResponse } from "../models/ApiResponse";
import type { Product } from "../models/Product";

export interface ProductRepository {
    getProducts(): Promise<ApiResponse>;
    addNewProduct(product: Product): Promise<ApiResponse>;
    updateProduct(product: Product): Promise<ApiResponse>;
}