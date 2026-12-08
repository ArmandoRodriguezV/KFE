import type { DashboardRepository } from "../../domain/repositories/DashboardRepository";

export class GetHistoryUc {
    constructor(
        private dashboardRepo: DashboardRepository
    ) { }

    async exec() {
        return await this.dashboardRepo.getHistory();
    }
}