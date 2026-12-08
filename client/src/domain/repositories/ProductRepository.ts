import type { ApiResponse } from "../models/shared/ApiResponse";
import type { Product } from "../models/product/Product";

export interface ProductRepository {
    getProducts(): Promise<ApiResponse>;
    addNewProduct(product: Product): Promise<ApiResponse>;
    updateProduct(product: Product): Promise<ApiResponse>;
}