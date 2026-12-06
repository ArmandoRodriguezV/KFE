import type { ProductRepository } from "../../product/domain/repositories/ProductRepository.js";
import type { OrderDetail } from "../domain/models/OrderDetail.js";
import type { OrderRepository } from "../domain/repositories/OrderRepository.js";

export class AddProductForOrderUc {
    constructor(
        private orderRepo: OrderRepository,
        private productRepo: ProductRepository
    ) { }

    async exec(order_id: number, product_id: number, quantity: number) {
        const product = await this.productRepo.getProductById(product_id);
        if (!product) throw new Error(`Error en la orden ${order_id}, el producto no existente`);

        const order: OrderDetail = {
            order_id,
            product_id,
            quantity,
            unit_price: product.price!
        }

        await this.orderRepo.addProductForOrder(order);
    }
}