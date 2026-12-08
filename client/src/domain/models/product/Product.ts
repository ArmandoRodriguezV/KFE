export type Category = 'food' | 'drink' | 'dessert' | 'bakery' | 'snack' | 'complement';

export interface Product {
    id?: number;
    name?: string;
    category?: Category;
    price?: number;
    state?: boolean;
    amount?: number;
}