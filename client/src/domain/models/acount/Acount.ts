import type { OrderState } from "./order/Order";

export interface Acount {
    order_id?: number;
    create_at?: Date;
    state?: OrderState;
    product_id?: number;
    product_name?: string;
    quantity?: number;
    unit_price?: number;
    subtotal?: number;
    total?: number;
    total_products?: number;
}