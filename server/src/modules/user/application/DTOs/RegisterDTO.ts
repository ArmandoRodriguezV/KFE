export interface RegisterDTO {
    username: string;
    name: string;
    password: string;
    rol: 'caisher' | 'admin';
}