import type { ApiResponse } from "../models/shared/ApiResponse";
import type { Order } from "../models/order/Order";
import type { OrderDetail } from "../models/OrderDetail";

export interface OrderRepository {
    createNewOrder(): Promise<ApiResponse>;
    getOrder(id: number): Promise<ApiResponse>;
    getAllOrders(page: number, limit: number): Promise<ApiResponse>;
    getOrderDetailsByOrderId(id: number): Promise<ApiResponse>;
    updateOrderDetail(order: OrderDetail): Promise<ApiResponse>;
    addOrderDetail(order: OrderDetail): Promise<ApiResponse>;
    updateOrderState(order: Order): Promise<ApiResponse>;
}