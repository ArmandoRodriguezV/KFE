import { db } from "../../../../infrastructure/database/mysql.js";
import type { Acount } from "../../domain/models/Acount.js";
import type { Order } from "../../domain/models/Order.js";
import type { OrderDetail } from "../../domain/models/OrderDetail.js";
import type { OrderRepository } from "../../domain/repositories/OrderRepository.js";

export class OrderRepositoryMySQL implements OrderRepository {
    async generateNewOrder(): Promise<void> {
        await db.execute(`
            INSERT INTO orders () VALUES ()
            `);
    }

    async getAllOrders(page: number, limit: number): Promise<Order[]> {
        const offset = (page - 1) * limit;
        const [rows]: any[] = await db.execute(`
            SELECT * FROM orders
            ORDER BY id DESC LIMIT ? OFFSET ?
            `, [limit, offset]
        );
        return rows;
    }

    async addProductForOrder(orderD: OrderDetail): Promise<void> {
        await db.query(`
            INSERT INTO order_detail (order_id, product_id, quantity, unit_price)
            VALUES (?, ?, ?, ?)
            `, [orderD.order_id, orderD.product_id, orderD.quantity, orderD.unit_price]);
    }

    async getOrder(id: number): Promise<Order> {
        const [rows]: any[] = await db.query(`
            SELECT * FROM orders WHERE id = ?
            `, [id]);

        return rows[0];
    }

    async removeProductForOrder(orderD: OrderDetail): Promise<void> {
        await db.query(`
            DELETE FROM order_detail WHERE order_id = ? AND product_id = ?
            `, [orderD.order_id, orderD.product_id]);
    }

    async updateProductQuantity(orderD: OrderDetail): Promise<void> {
        await db.query(`
            UPDATE order_detail
            SET quantity = ?
            WHERE order_id = ? AND product_id = ?
            `, [orderD.quantity, orderD.order_id, orderD.product_id]);
    }

    async generateAcount(id: number): Promise<Acount[]> {
        const [rows]: any[] = await db.execute(`
            SELECT
                o.id AS order_id,
                o.created_at,
                o.state,
                p.id AS product_id,
                p.name AS product_name,
                od.quantity,
                od.unit_price,
                (od.quantity * od.unit_price) AS subtotal,
                SUM(od.quantity * od.unit_price) OVER() AS total,
                SUM(od.quantity) OVER() AS total_products
            FROM orders o
            INNER JOIN order_detail od ON o.id = od.order_id
            INNER JOIN product p ON od.product_id = p.id
            WHERE o.id = ?
            `, [id]);

        return rows;
    }

    async updateOrder(order: Order): Promise<void> {
        await db.query(`
            UPDATE orders
            SET state = ?
            WHERE id = ?
            `, [order.state, order.id]);
    }

    async getOrderDetailByOrderId(id: number): Promise<OrderDetail[]> {
        const [rows]: any[] = await db.execute(`
            SELECT * FROM order_detail
            WHERE order_id = ?
            `, [id]);

        return rows;
    }
}