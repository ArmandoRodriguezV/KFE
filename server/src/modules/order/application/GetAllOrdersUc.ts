import type { OrderRepository } from "../domain/repositories/OrderRepository.js";

export class GetAllOrdersUc {
    constructor(
        private orderRepo: OrderRepository
    ) { }

    async exec() {
        return await this.orderRepo.getAllOrders();
    }
}