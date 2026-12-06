import type { Acount } from "../models/Acount.js";
import type { Order } from "../models/Order.js";
import type { OrderDetail } from "../models/OrderDetail.js";

export interface OrderRepository {
    generateNewOrder(): Promise<void>;
    getAllOrders(): Promise<Order[]>;
    getOrder(id: number): Promise<Order>;
    addProductForOrder(orderD: OrderDetail): Promise<void>;
    removeProductForOrder(orderD: OrderDetail): Promise<void>;
    updateProductQuantity(orderD: OrderDetail): Promise<void>;
    generateAcount(id: number): Promise<Acount[]>;
    updateOrder(order: Order): Promise<void>;
}