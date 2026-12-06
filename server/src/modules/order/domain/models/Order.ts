export interface Order {
    id?: number;
    created_at?: Date;
    state?: 'pending' | 'paid' | 'cancelled';
}