export type OrderState = 'pending' | 'paid' | 'cancelled'

export interface Order {
    id?: number;
    created_at?: Date;
    state?: OrderState;
}