import type { OrderRepository } from "../domain/repositories/OrderRepository.js";

export class GetOrderDetailByOrderIdUc {
    constructor(
        private orderRepo: OrderRepository
    ) { }

    async exec(id: number) {
        return await this.orderRepo.getOrderDetailByOrderId(id);
    }
}