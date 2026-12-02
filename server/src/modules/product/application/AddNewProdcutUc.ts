import type { ProductRepository } from "../domain/repositories/ProductRepository.js";

export class AddNewProductUc {
    constructor(
        private productRepo: ProductRepository
    ) { }

    async exec(name: string, description: string, price: number) {
        await this.productRepo.addNewProduct({ name, description, price });
    }
}