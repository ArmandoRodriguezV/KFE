import type { ApiResponse } from "../models/ApiResponse";

export interface UserRepository {
    login(username: string, password: string): Promise<ApiResponse>;
    getProfile(): Promise<ApiResponse>;
    logout(): Promise<ApiResponse>;
}