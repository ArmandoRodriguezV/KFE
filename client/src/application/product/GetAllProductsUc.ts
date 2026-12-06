import type { ProductRepository } from "../../domain/repositories/ProductRepository";

export class GetAllProductsUc {
    constructor(
        private productRepo: ProductRepository
    ) { }

    async exec() {
        return await this.productRepo.getProducts();
    }
}