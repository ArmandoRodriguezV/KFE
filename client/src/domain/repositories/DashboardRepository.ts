import type { ApiResponse } from "../models/shared/ApiResponse";

export interface DashboardRepository {
    getBestThreProducts(): Promise<ApiResponse>;
    getInfoByDate(start: Date, end: Date): Promise<ApiResponse>;
    getHistory(): Promise<ApiResponse>;
}