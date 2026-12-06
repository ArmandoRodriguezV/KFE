export interface Product {
    id?: number;
    name?: string;
    category?: 'food' | 'drink' | 'dessert' | 'bakery' | 'snack' | 'complement';
    price?: number;
    state?: boolean;
    amount?: number;
}