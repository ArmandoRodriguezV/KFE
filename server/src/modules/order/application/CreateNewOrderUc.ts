import type { OrderRepository } from "../domain/repositories/OrderRepository.js";

export class CreateNewOrderUc {
    constructor(
        private orderRepository: OrderRepository
    ) { }

    async exec() {
        await this.orderRepository.generateNewOrder();
    }
}