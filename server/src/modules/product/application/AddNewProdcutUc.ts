import type { ProductRepository } from "../domain/repositories/ProductRepository.js";

export class AddNewProductUc {
    constructor(
        private productRepo: ProductRepository
    ) { }

    async exec(name: string, category: string, price: number) {
        await this.productRepo.addNewProduct({ name, category, price });
    }
}