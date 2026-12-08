import type { Category } from "../../domain/models/product/Product";
import type { ProductRepository } from "../../domain/repositories/ProductRepository";

export class AddNewProductUc {
    constructor(
        private productRepo: ProductRepository
    ) { }

    async exec(name: string, category: Category, price: number) {
        return await this.productRepo.addNewProduct({ name, category, price });
    }
}