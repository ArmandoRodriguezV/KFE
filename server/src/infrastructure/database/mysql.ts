import dotnev from 'dotenv';
import { createPool } from 'mysql2/promise';
dotnev.config();

const DB_NAME = String(process.env.DB_NAME)
const DB_PASSWORD = String(process.env.DB_PASSWORD)
const DB_USER = String(process.env.DB_USER)
const DB_HOST = String(process.env.DB_HOST)

export const db = createPool({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});