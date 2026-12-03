import type { UserRepository } from "../domain/repositories/UserRepository.js";

export class GetUserByUsernameUc {
    constructor(
        private userRepo: UserRepository
    ) { }

    async exec(username: string) {
        const user = await this.userRepo.getUserByUsername(username);
        delete user?.hash;
        delete user?.token;
        return user;
    }
}