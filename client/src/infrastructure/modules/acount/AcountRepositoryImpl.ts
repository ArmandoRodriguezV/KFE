import type { ApiResponse } from "../../../domain/models/shared/ApiResponse";
import type { AcountRepository } from "../../../domain/repositories/AcountRepository";
import api from "../../http/api";

export class AcountRepositoryImpl implements AcountRepository {
    async createFinalAcount(id: number): Promise<ApiResponse> {
        const { data } = await api.get(`/order/acount?id=${id}`);
        return data;
    }
}