import type { OrderState } from "../../domain/models/order/Order";
import type { OrderRepository } from "../../domain/repositories/OrderRepository";

export class UpdateOrderStateUc {
    constructor(
        private orderRepo: OrderRepository
    ) { }

    async exec(id: number, state: OrderState) {
        return await this.orderRepo.updateOrderState({ id, state });
    }
}