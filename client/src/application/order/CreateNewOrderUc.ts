import type { OrderRepository } from "../../domain/repositories/OrderRepository";

export class CreateNewOrderUc {
    constructor(
        private orderRepo: OrderRepository
    ) { }

    async exec() {
        return await this.orderRepo.createNewOrder();
    }
}