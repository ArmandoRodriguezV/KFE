import type { ApiResponse } from "../models/shared/ApiResponse";

export interface AcountRepository {
    createFinalAcount(id: number): Promise<ApiResponse>;
}