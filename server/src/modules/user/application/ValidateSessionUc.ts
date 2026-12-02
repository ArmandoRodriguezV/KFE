import type { UserRepository } from "../domain/repositories/UserRepository.js";

export class ValidateSessionUc {
    constructor(
        private userRepo: UserRepository
    ) { }

    async exec(token: string) {
        const user = await this.userRepo.getUserByToken(token);
        if (!user) return;
        if (!user.state) return;
        if (!user.token) return;

        delete user.hash;

        return user;
    }
}