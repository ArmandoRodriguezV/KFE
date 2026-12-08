import type { DashboardRepository } from "../domain/repositories/DashboardRepository.js";

export class GetTheThreeBestUc {
    constructor(
        private rankingRepo: DashboardRepository
    ) { }

    async exec() {
        return await this.rankingRepo.getTheThreeBest();
    }
}