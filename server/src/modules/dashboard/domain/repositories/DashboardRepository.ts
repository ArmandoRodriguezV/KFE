import type { ProductBoard } from "../models/ProductBoard.js";

export interface DashboardRepository {
    getTheThreeBest(): Promise<ProductBoard[]>;
    getInfoByDate(start: Date, end: Date): Promise<ProductBoard[]>
    getProductsSoldHistory(): Promise<ProductBoard[]>;
}