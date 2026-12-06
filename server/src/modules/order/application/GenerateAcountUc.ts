import type { OrderRepository } from "../domain/repositories/OrderRepository.js";

export class GenerateAcountUc {
    constructor(
        private orderRepo: OrderRepository
    ) { }

    async exec(id: number) {
        return await this.orderRepo.generateAcount(id);
    }
}