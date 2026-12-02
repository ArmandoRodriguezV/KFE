import { hashPassword } from "../../../infrastructure/hash/hash.js";
import { randomUUID } from 'node:crypto';
import type { User } from "../domain/models/User.js";
import type { UserRepository } from "../domain/repositories/UserRepository.js";
import type { RegisterDTO } from "./DTOs/RegisterDTO.js";

export class RegisterUc {
    constructor(
        private userRepo: UserRepository
    ) { }

    async exec(dto: RegisterDTO) {
        const payload: User = {
            username: dto.username,
            hash: await hashPassword(dto.password),
            name: dto.name,
            rol: dto.rol,
            token: randomUUID()
        }

        await this.userRepo.registerUser(payload);
    }
}