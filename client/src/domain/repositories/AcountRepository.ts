import type { ApiResponse } from "../models/ApiResponse";

export interface AcountRepository {
    createFinalAcount(id: number): Promise<ApiResponse>;
}