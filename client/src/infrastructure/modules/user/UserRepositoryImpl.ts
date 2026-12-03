import type { ApiResponse } from "../../../domain/models/ApiResponse";
import type { UserRepository } from "../../../domain/repositories/UserRepository";
import { api } from "../../http/api";

export class UserRepositoryImpl implements UserRepository {
    async login(username: string, password: string): Promise<ApiResponse> {
        const { data } = await api.post('/user/login', { username, password });
        return data;
    }

    async getProfile(): Promise<ApiResponse> {
        const { data } = await api.get('/user/profile');
        return data;
    }

    async logout(): Promise<ApiResponse> {
        const { data } = await api.delete('/user/logout');
        return data;
    }
}