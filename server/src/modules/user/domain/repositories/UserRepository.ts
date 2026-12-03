import type { User } from "../models/User.js";

export interface UserRepository {
    registerUser(user: User): Promise<void>;
    changeToken(username: string, newToken: string): Promise<User>;
    getUserByToken(token: string): Promise<User | null>;
    getUserByUsername(username: string): Promise<User | null>;
    removeToken(username: string): Promise<void>;
}