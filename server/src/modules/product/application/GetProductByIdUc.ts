import type { ProductRepository } from "../domain/repositories/ProductRepository.js";

export class GetProductByIdYc {
    constructor(
        private productRepo: ProductRepository
    ) { }

    async exec(id: number) {
        return await this.productRepo.getProductById(id);
    }
}