import { db } from "../../../../infrastructure/database/mysql.js";
import type { Product } from "../../domain/models/Product.js";
import type { ProductRepository } from "../../domain/repositories/ProductRepository.js";

export class ProductRepositoryMySQL implements ProductRepository {
    async addNewProduct(product: Product): Promise<void> {
        await db.query(`
            INSERT INTO product (name, category, price) 
            VALUES (?, ?, ?)
        `, [product.name, product.category, product.price]);
    }

    async getProductById(id: number): Promise<Product> {
        const [rows]: any[] = await db.execute(`
            SELECT * FROM product WHERE id = ?
            `, [id]);

        return rows[0];
    }

    async getAllProducts(): Promise<Product[]> {
        const [rows]: any[] = await db.execute(`
            SELECT * FROM product ORDER BY category ASC
            `);

        return rows;
    }

    async updateProduct(id: number, field: string, data: any): Promise<void> {
        await db.query(`
            UPDATE product
            SET ${field} = ?
            WHERE id = ?
            `, [data, id]);
    }
}