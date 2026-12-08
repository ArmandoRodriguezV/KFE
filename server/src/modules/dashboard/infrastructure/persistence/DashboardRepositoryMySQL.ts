import { db } from "../../../../infrastructure/database/mysql.js";
import type { ProductBoard } from "../../domain/models/ProductBoard.js";
import type { DashboardRepository } from "../../domain/repositories/DashboardRepository.js";

export class DashboardRepositoryMySQL implements DashboardRepository {
    async getTheThreeBest(): Promise<ProductBoard[]> {
        const [rows]: any[] = await db.execute(`
            SELECT
                p.id AS product_id,
                p.name AS product_name,
                SUM(od.quantity) AS total_sold,
                SUM(od.unit_price) AS total_gain
            FROM order_detail od
            INNER JOIN orders o ON od.order_id = o.id
            INNER JOIN product p ON od.product_id = p.id
            WHERE o.state = 'paid'
            GROUP BY p.id, p.name
            ORDER BY total_sold DESC
            LIMIT 3
        `);

        return rows;
    }

    async getInfoByDate(start: Date, end: Date): Promise<ProductBoard[]> {
        const [rows]: any[] = await db.execute(`
            SELECT
                p.id AS product_id,
                p.name AS product_name,
                p.category,
                SUM(od.quantity) AS total_sold,
                SUM(od.quantity * od.unit_price) AS total_gain
            FROM order_detail od
            INNER JOIN orders o ON od.order_id = o.id
            INNER JOIN product p ON od.product_id = p.id
            WHERE
                o.state = 'paid'
                AND o.created_at >= ?
                AND o.created_at < ?
            GROUP BY
                p.id,
                p.name,
                p.category
            ORDER BY total_sold DESC
        `, [start, end]);

        return rows;
    }

    async getProductsSoldHistory(): Promise<ProductBoard[]> {
        const [rows]: any[] = await db.execute(`
            SELECT
                p.id AS product_id,
                p.name AS product_name,
                SUM(od.quantity) AS total_sold,
                SUM(od.quantity * od.unit_price) AS total_gain
            FROM order_detail od
            INNER JOIN orders o ON od.order_id = o.id
            INNER JOIN product p ON od.product_id = p.id
            WHERE o.state = 'paid'
            GROUP BY p.id, p.name, p.category
            ORDER BY total_sold DESC
        `);

        return rows;
    }
}