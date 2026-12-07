export interface Acount {
    order_id: number;
    created_at: Date;
    state: 'pending' | 'paid' | 'cancelled';
    product_id: number;
    name: string;
    quantity: number;
    unit_price: number;
    subtotal: number;
    total: number;
    total_products: number;
}