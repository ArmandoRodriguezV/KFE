import type { ProductRepository } from "../../product/domain/repositories/ProductRepository.js";
import type { OrderDetail } from "../domain/models/OrderDetail.js";
import type { OrderRepository } from "../domain/repositories/OrderRepository.js";

export class UpdateProductOrderUc {
    constructor(
        private orderRepo: OrderRepository,
        private productRepo: ProductRepository
    ) { }

    async exec(order_id: number, product_id: number, amount: number) {
        const product = await this.productRepo.getProductById(product_id);
        if (!product) throw new Error(`Error en la orden ${order_id}, el producto no existente`);

        const order: OrderDetail = {
            product_id,
            order_id,
            quantity: amount
        }

        if (amount <= 0) {
            await this.orderRepo.removeProductForOrder(order);
            return "Producto elimiado";
        }

        await this.orderRepo.updateProductQuantity(order);
    }
}