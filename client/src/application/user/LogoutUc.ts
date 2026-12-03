import type { UserRepository } from "../../domain/repositories/UserRepository";

export class LogoutUc {
    constructor(
        private userRepo: UserRepository
    ) { }

    async exec() {
        return await this.userRepo.logout();
    }
}