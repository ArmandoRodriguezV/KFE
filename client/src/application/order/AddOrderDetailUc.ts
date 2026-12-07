import type { OrderRepository } from "../../domain/repositories/OrderRepository";

export class AddOrderDetailUc {
    constructor(
        private orderRepo: OrderRepository
    ) { }

    async exec(order_id: number, product_id: number, amount: number) {
        return await this.orderRepo.addOrderDetail({ order_id, product_id, quantity: amount });
    }
}