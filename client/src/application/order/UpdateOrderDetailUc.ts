import type { OrderRepository } from "../../domain/repositories/OrderRepository";

export class UpdateOrderDetailUc {
    constructor(
        private orderRepo: OrderRepository
    ) { }

    async exec(order_id: number, product_id: number, amount: number) {
        return await this.orderRepo.updateOrderDetail({ order_id, product_id, quantity: amount });
    }
}