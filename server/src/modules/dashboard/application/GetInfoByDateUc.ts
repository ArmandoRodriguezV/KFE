import type { DashboardRepository } from "../domain/repositories/DashboardRepository.js";

export class GetInfoByDateUc {
    constructor(
        private dashboardRepo: DashboardRepository
    ) { }

    async exec(start: Date, end: Date) {
        return await this.dashboardRepo.getInfoByDate(start, end);
    }
}