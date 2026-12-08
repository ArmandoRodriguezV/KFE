import type { DashboardRepository } from "../../domain/repositories/DashboardRepository";

export class GetRankingUc {
    constructor(
        private dashboardRepo: DashboardRepository
    ) { }

    async exec() {
        return await this.dashboardRepo.getBestThreProducts();
    }
}