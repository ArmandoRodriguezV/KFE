import type { OrderRepository } from "../../domain/repositories/OrderRepository";

export class GetAllOrdersUc {
    constructor(
        private orderRepo: OrderRepository
    ) { }

    async exec(page: number, limit: number) {
        return await this.orderRepo.getAllOrders(page, limit);
    }
}