import type { OrderRepository } from "../../domain/repositories/OrderRepository";

export class GetOrderDetailByOrderIdUc {
    constructor(
        private orderRepo: OrderRepository
    ) { }

    async exec(id: number) {
        return await this.orderRepo.getOrderDetailsByOrderId(id);
    }
}