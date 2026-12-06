import type { OrderRepository } from "../domain/repositories/OrderRepository.js";

export class GetOrderUc {
    constructor(
        private orderRepo: OrderRepository
    ) { }

    async exec(id: number) {
        return await this.orderRepo.getOrder(id);
    }
}