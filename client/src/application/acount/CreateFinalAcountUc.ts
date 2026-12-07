import type { AcountRepository } from "../../domain/repositories/AcountRepository";

export class CreateFinalAcountUc {
    constructor(
        private acountRepo: AcountRepository
    ) { }

    async exec(id: number) {
        return await this.acountRepo.createFinalAcount(id);
    }
}