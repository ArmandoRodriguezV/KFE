import type { ProductRepository } from "../domain/repositories/ProductRepository.js";

export class UpdateProductUc {
    constructor(
        private productRepo: ProductRepository
    ) { }

    async exec(id: number, name: string, category: string, price: number) {
        await this.productRepo.updateProduct(id, 'name', name);
        await this.productRepo.updateProduct(id, 'category', category);
        await this.productRepo.updateProduct(id, 'price', price);
    }
}