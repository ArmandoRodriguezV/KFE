import type { ApiResponse } from "../models/ApiResponse";

export interface ProductRepository {
    getProducts(): Promise<ApiResponse>;
}