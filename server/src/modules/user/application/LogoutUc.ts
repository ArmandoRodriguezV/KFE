import type { UserRepository } from "../domain/repositories/UserRepository.js";

export class LogoutUc {
    constructor(
        private userRepo: UserRepository
    ) { }

    async exec(username: string) {
        await this.userRepo.removeToken(username);
    }
}