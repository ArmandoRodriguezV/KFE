import type { Request, Response } from "express";
import { apiResponse } from "../../../../infrastructure/responses/Responses.js";
import type { GetTheThreeBestUc } from "../../application/GetTheThreeBestUc.js";
import type { GetInfoByDateUc } from "../../application/GetInfoByDateUc.js";
import type { GetProductHistoryUc } from "../../application/GetProductHistoryUc.js";

export class DashboardController {
    constructor(
        private getTheThreeBestUc: GetTheThreeBestUc,
        private getInfoByDateUc: GetInfoByDateUc,
        private getProductHistoryUc: GetProductHistoryUc
    ) { }

    getTheThreeBest = async (_req: Request, res: Response) => {
        try {
            const data = await this.getTheThreeBestUc.exec();
            return res.status(200).json(apiResponse.success("", data));
        } catch (err) {
            return res.status(500).json(apiResponse.error((err as Error).message));
        }
    }

    getInfoByDate = async (req: Request, res: Response) => {
        try {
            const { start, end } = req.query;
            console.log(start)
            const data = await this.getInfoByDateUc.exec(new Date(start as string), new Date(end as string));
            return res.status(200).json(apiResponse.success("", data));
        } catch (err) {
            return res.status(500).json(apiResponse.error((err as Error).message));
        }
    }

    getProductHistory = async (_req: Request, res: Response) => {
        try {
            const data = await this.getProductHistoryUc.exec();
            return res.status(200).json(apiResponse.success("", data));
        } catch (err) {
            return res.status(500).json(apiResponse.error((err as Error).message));
        }
    }
}