import type { Category } from "../product/Product";

export interface ProductBoard {
    product_id?: number;
    product_name?: string;
    category?: Category;
    total_sold?: number;
    total_gain?: number;
}