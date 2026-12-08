import type { ApiResponse } from "../../../domain/models/shared/ApiResponse";
import type { Order } from "../../../domain/models/order/Order";
import type { OrderDetail } from "../../../domain/models/OrderDetail";
import type { OrderRepository } from "../../../domain/repositories/OrderRepository";
import api from "../../http/api";

export class OrderRepositoryImpl implements OrderRepository {
    async createNewOrder(): Promise<ApiResponse> {
        const { data } = await api.post("/order/create");
        return data;
    }

    async getOrder(id: number): Promise<ApiResponse> {
        const { data } = await api.get(`/order/order?id=${id}`);
        return data;
    }

    async getAllOrders(page: number, limit: number): Promise<ApiResponse> {
        const { data } = await api.get(`/order/all?page=${page}&limit=${limit}`);
        return data;
    }

    async getOrderDetailsByOrderId(id: number): Promise<ApiResponse> {
        const { data } = await api.get(`/order/order-detail?order_id=${id}`);
        return data;
    }

    async updateOrderDetail(order: OrderDetail): Promise<ApiResponse> {
        const { data } = await api.put(`/order/update-product`, {
            order_id: order.order_id,
            product_id: order.product_id,
            amount: order.quantity
        });
        return data;
    }

    async addOrderDetail(order: OrderDetail): Promise<ApiResponse> {
        const { data } = await api.post(`/order/add-product`, {
            order_id: order.order_id,
            product_id: order.product_id,
            amount: order.quantity
        });
        return data;
    }

    async updateOrderState(order: Order): Promise<ApiResponse> {
        const { data } = await api.patch(`/order/update-state`, {
            order_id: order.id,
            state: order.state,
        });
        return data;
    }
}