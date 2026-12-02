export interface User {
    id?: number;
    username?: string;
    name?: string;
    hash?: string;
    token?: string;
    rol?: 'caisher' | 'admin';
    state?: boolean;
    created_at?: Date;
}