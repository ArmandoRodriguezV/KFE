import { randomUUID } from 'node:crypto';
import { comparePassword } from "../../../infrastructure/hash/hash.js";
import type { UserRepository } from "../domain/repositories/UserRepository.js";

export class LoginUc {
    constructor(
        private userRepo: UserRepository
    ) { }

    async exec(username: string, password: string) {
        const user = await this.userRepo.getUserByUsername(username);

        if (!user) return;
        const compare = await comparePassword(password, user.hash!);

        if (!compare) return;

        const token = randomUUID();
        await this.userRepo.changeToken(username, token);

        const session = await this.userRepo.getUserByUsername(username);

        if (!session) return;
        return session.token;
    }
}