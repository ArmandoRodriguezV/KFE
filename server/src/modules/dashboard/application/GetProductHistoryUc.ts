import type { DashboardRepository } from "../domain/repositories/DashboardRepository.js";

export class GetProductHistoryUc {
    constructor(
        private dashboardRepo: DashboardRepository
    ) { }

    async exec() {
        return await this.dashboardRepo.getProductsSoldHistory();
    }
}