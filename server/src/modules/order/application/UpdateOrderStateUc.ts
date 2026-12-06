import type { OrderRepository } from "../domain/repositories/OrderRepository.js";

export class UpdateOrderStateUc {
    constructor(
        private orderRepo: OrderRepository
    ) { }

    async exec(id: number, state: string) {
        const orderState = state as "pending" | "paid" | "cancelled"
        await this.orderRepo.updateOrder({ id, state: orderState });
    }
}