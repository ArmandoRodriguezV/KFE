import type { UserRepository } from "../../domain/repositories/UserRepository";
import { setToken } from "../../infrastructure/storage/storage";

export class LoginUc {
    constructor(
        private userRepo: UserRepository
    ) { }
    async exec(username: string, password: string) {
        const data = await this.userRepo.login(username, password);

        const token = data.payload.token;
        setToken(token);
        return data.payload;
    }
}