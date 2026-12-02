import type { ProductRepository } from "../domain/repositories/ProductRepository.js";

export class GetAllProductsUc {
    constructor(
        private productRepo: ProductRepository
    ) { }

    async exec() {
        return await this.productRepo.getAllProducts();
    }
} 