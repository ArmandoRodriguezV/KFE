import { db } from "../../../../infrastructure/database/mysql.js";
import type { User } from "../../domain/models/User.js";
import type { UserRepository } from "../../domain/repositories/UserRepository.js";

export class UserRepositoryMySQL implements UserRepository {
    async getUserByToken(token: string): Promise<User | null> {
        const [rows]: any[] = await db.query(`
            SELECT * FROM user WHERE token = ?
            `, [token]);

        return rows[0] ?? null;
    }

    async getUserByUsername(username: string): Promise<User | null> {
        const [rows]: any[] = await db.query(`
            SELECT * FROM user WHERE username = ?
            `, [username]);

        return rows[0] ?? null;
    }

    async changeToken(username: string, newToken: string): Promise<User> {
        const [rows]: any[] = await db.query(`
            UPDATE user 
            SET token = ?
            WHERE username = ?
            `, [newToken, username]);

        return rows[0];
    }

    async registerUser(user: User): Promise<void> {
        await db.query(`
            INSERT INTO user (username, name, hash, token, rol)
            VALUES (?, ?, ?, ?, ?)    
            `, [user.username, user.name, user.hash, user.token, user.rol]);
    }

    async removeToken(username: string): Promise<void> {
        await db.execute(`
            UPDATE user
            SET token = NULL
            WHERE username = ?
            `, [username]);
    }
}