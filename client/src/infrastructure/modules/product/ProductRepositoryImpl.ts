import type { ApiResponse } from "../../../domain/models/ApiResponse";
import type { ProductRepository } from "../../../domain/repositories/ProductRepository";
import { api } from "../../http/api";

export class ProductRepositoryImpl implements ProductRepository {
    async getProducts(): Promise<ApiResponse> {
        const { data } = await api.get('/product/all');
        return data;
    }
}