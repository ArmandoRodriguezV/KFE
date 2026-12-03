import type { UserRepository } from "../../domain/repositories/UserRepository";

export class GetProfileUc {
    constructor(
        private userRepo: UserRepository
    ) { }

    async exec() {
        return await this.userRepo.getProfile();
    }
}