import type { Request, Response } from 'express';
import type { AddNewProductUc } from "../../application/AddNewProdcutUc.js";
import type { GetAllProductsUc } from "../../application/GetAllProductsUc.js";
import type { GetProductByIdYc } from "../../application/GetProductByIdUc.js";

export class ProductController {
    constructor(
        private addNewProductUc: AddNewProductUc,
        private getAllProductsUc: GetAllProductsUc,
        private getProductByIdUc: GetProductByIdYc
    ) { }

    addNewProduct = async (req: Request, res: Response) => {
        try {
            const { name, description, price } = req.body;
            await this.addNewProductUc.exec(name, description, price);
            return res.status(200).json({ message: "Producto añadido satisfactoriamente" });
        } catch (err) {
            return res.status(500).json({ message: err });
        }
    }

    getAllProducts = async (_req: Request, res: Response) => {
        try {
            const products = await this.getAllProductsUc.exec();
            return res.status(200).json({ payload: products });
        } catch (err) {
            return res.status(500).json({ message: err });
        }
    }

    getProductById = async (req: Request, res: Response) => {
        try {
            const { id } = req.query;
            const product = await this.getProductByIdUc.exec(Number(id));
            return res.status(200).json({ payload: product });
        } catch (err) {
            return res.status(500).json({ message: err });
        }
    }
}