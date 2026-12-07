import type { Request, Response } from "express";
import { apiResponse } from "../../../../infrastructure/responses/Responses.js";
import type { CreateNewOrderUc } from "../../application/CreateNewOrderUc.js";
import type { GetAllOrdersUc } from "../../application/GetAllOrdersUc.js";
import type { AddProductForOrderUc } from "../../application/AddProductForOrderUc.js";
import type { UpdateProductOrderUc } from "../../application/UpdateProductOrderUc.js";
import type { GenerateAcountUc } from "../../application/GenerateAcountUc.js";
import type { UpdateOrderStateUc } from "../../application/UpdateOrderStateUc.js";
import type { GetOrderUc } from "../../application/GetOrderUc.js";
import type { GetOrderDetailByOrderIdUc } from "../../application/GetOrderDetailByOrderIdUc.js";

export class OrderController {
    constructor(
        private createNewOrderUc: CreateNewOrderUc,
        private getAllOrdersUc: GetAllOrdersUc,
        private getOrderUc: GetOrderUc,
        private addProductForOrderUc: AddProductForOrderUc,
        private updateProductOrderUc: UpdateProductOrderUc,
        private generateAcountUc: GenerateAcountUc,
        private updateOrderStateUc: UpdateOrderStateUc,
        private getOrderDetailByOrderIdUc: GetOrderDetailByOrderIdUc
    ) { }

    createNewOrder = async (_req: Request, res: Response) => {
        try {
            await this.createNewOrderUc.exec();
            return res.status(200).json(apiResponse.success("Orden generada"));
        } catch (err) {
            return res.status(500).json(apiResponse.error((err as Error).message));
        }
    }

    getAllOrders = async (req: Request, res: Response) => {
        try {
            const { page, limit } = req.query;
            const orders = await this.getAllOrdersUc.exec(Number(page), Number(limit));
            return res.status(200).json(apiResponse.success("", orders));
        } catch (err) {
            return res.status(500).json(apiResponse.error((err as Error).message));
        }
    }

    getOrder = async (req: Request, res: Response) => {
        try {
            const { id } = req.query;
            const order = await this.getOrderUc.exec(Number(id));
            return res.status(200).json(apiResponse.success(`Orden ${id}`, order));
        } catch (err) {
            return res.status(500).json(apiResponse.error((err as Error).message));
        }
    }

    addProductForOrder = async (req: Request, res: Response) => {
        try {
            const { order_id, product_id, amount } = req.body;
            await this.addProductForOrderUc.exec(order_id, product_id, amount);
            return res.status(200).json(apiResponse.success(`Orden ${order_id} actualizada`));
        } catch (err) {
            return res.status(500).json(apiResponse.error((err as Error).message));
        }
    }

    updateProductOrder = async (req: Request, res: Response) => {
        try {
            const { order_id, product_id, amount } = req.body;
            const message = await this.updateProductOrderUc.exec(order_id, product_id, amount);
            return res.status(200).json(apiResponse.success(message ? message : `Orden ${order_id} actualizada, producto modificado`));
        } catch (err) {
            return res.status(500).json(apiResponse.error((err as Error).message));
        }
    }

    generateAcount = async (req: Request, res: Response) => {
        try {
            const { id } = req.query;
            const acount = await this.generateAcountUc.exec(Number(id));
            return res.status(200).json(apiResponse.success("Cuenta", acount));
        } catch (err) {
            return res.status(500).json(apiResponse.error((err as Error).message));
        }
    }

    updateOrderState = async (req: Request, res: Response) => {
        try {
            const { order_id, state } = req.body;
            await this.updateOrderStateUc.exec(Number(order_id), String(state));
            return res.status(200).json(apiResponse.success("La cuenta se ha finalizado"));
        } catch (err) {
            return res.status(500).json(apiResponse.error((err as Error).message));
        }
    }

    getOrderDetailByOrderId = async (req: Request, res: Response) => {
        try {
            const { order_id } = req.query;
            const orders = await this.getOrderDetailByOrderIdUc.exec(Number(order_id));
            return res.status(200).json(apiResponse.success("", orders));
        } catch (err) {
            return res.status(500).json(apiResponse.error((err as Error).message));
        }
    }
}