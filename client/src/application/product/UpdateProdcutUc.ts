import type { Category } from "../../domain/models/product/Product";
import type { ProductRepository } from "../../domain/repositories/ProductRepository";

export class UpdateProdcutUc {
    constructor(
        private productRepo: ProductRepository
    ) { }

    async exec(id: number, name: string, category: Category, price: number) {
        return await this.productRepo.updateProduct({ id, name, category, price });
    }
}