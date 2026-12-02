import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
dotenv.config();

const salt = Number(process.env.SALT);

export const hashPassword = async (password: string): Promise<string> => {
    const hash = await bcrypt.hash(password, salt);
    return hash;
}

export const comparePassword = async (password: string, hash: string): Promise<boolean> => {
    const isValid = await bcrypt.compare(password, hash);
    return isValid;
}