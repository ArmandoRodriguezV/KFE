import type { Request, Response } from 'express';
import { apiResponse } from '../../../../infrastructure/responses/Responses.js';
import type { AddNewProductUc } from "../../application/AddNewProdcutUc.js";
import type { GetAllProductsUc } from "../../application/GetAllProductsUc.js";
import type { GetProductByIdYc } from "../../application/GetProductByIdUc.js";
import type { UpdateProductUc } from '../../application/UpdateProductUc.js';

export class ProductController {
    constructor(
        private addNewProductUc: AddNewProductUc,
        private getAllProductsUc: GetAllProductsUc,
        private getProductByIdUc: GetProductByIdYc,
        private updateProductUc: UpdateProductUc
    ) { }

    addNewProduct = async (req: Request, res: Response) => {
        try {
            const { name, category, price } = req.body;
            await this.addNewProductUc.exec(name, category, price);
            return res.status(200).json(apiResponse.success("Producto agregado"));
        } catch (err) {
            return res.status(500).json(apiResponse.error((err as Error).message));
        }
    }

    getAllProducts = async (_req: Request, res: Response) => {
        try {
            const products = await this.getAllProductsUc.exec();
            return res.status(200).json(apiResponse.success("", products));
        } catch (err) {
            return res.status(500).json(apiResponse.error((err as Error).message));
        }
    }

    getProductById = async (req: Request, res: Response) => {
        try {
            const { id } = req.query;
            const product = await this.getProductByIdUc.exec(Number(id));
            return res.status(200).json(apiResponse.success("", product));
        } catch (err) {
            return res.status(500).json(apiResponse.error((err as Error).message));
        }
    }

    updateProduct = async (req: Request, res: Response) => {
        try {
            const { id, name, category, price } = req.body;
            await this.updateProductUc.exec(id, name, category, price);
            return res.status(200).json(apiResponse.success("Actualizado"));
        } catch (err) {
            console.log()
            return res.status(500).json(apiResponse.error((err as Error).message));
        }
    }
}