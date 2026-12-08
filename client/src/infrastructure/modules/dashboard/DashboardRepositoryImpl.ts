import type { ApiResponse } from "../../../domain/models/shared/ApiResponse";
import type { DashboardRepository } from "../../../domain/repositories/DashboardRepository";
import api from "../../http/api";

export class DashboardRepositoryImpl implements DashboardRepository {
    async getBestThreProducts(): Promise<ApiResponse> {
        const { data } = await api.get('/dashboard/ranking');
        return data;
    }

    async getInfoByDate(start: Date, end: Date): Promise<ApiResponse> {
        const { data } = await api.get('/dashboard/date', { params: { start, end } });
        return data;
    }

    async getHistory(): Promise<ApiResponse> {
        const { data } = await api.get('/dashboard/history');
        return data;
    }
}