
import type { ApiResponse } from "../../../domain/models/shared/ApiResponse";
import type { Product } from "../../../domain/models/product/Product";
import type { ProductRepository } from "../../../domain/repositories/ProductRepository";
import api from "../../http/api";

export class ProductRepositoryImpl implements ProductRepository {
    async getProducts(): Promise<ApiResponse> {
        const { data } = await api.get('/product/all');
        return data;
    }

    async addNewProduct(product: Product): Promise<ApiResponse> {
        const { data } = await api.post('/product/add', {
            name: product.name,
            category: product.category,
            price: product.price
        });
        return data;
    }

    async updateProduct(product: Product): Promise<ApiResponse> {
        const { data } = await api.put('/product/update-product', {
            id: product.id,
            name: product.name,
            category: product.category,
            price: product.price
        });
        return data;
    }
}