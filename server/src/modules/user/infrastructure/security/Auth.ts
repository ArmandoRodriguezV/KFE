import type { Request, Response, NextFunction } from "express";
import type { ValidateSessionUc } from "../../application/ValidateSessionUc.js";

export class Auth {
    constructor(
        private validateSessionUc: ValidateSessionUc
    ) { }

    async handle(req: Request, res: Response, next: NextFunction) {
        try {
            const authHeader = req.headers.authorization;

            if (!authHeader) return res.status(401).json({ message: "Sin autorización" });

            const token = authHeader.replace("Bearer ", "");

            const user = await this.validateSessionUc.exec(token);

            if (!user) return res.status(401).json({ message: "Sin autorización" });

            req.user = user;

            next();
        } catch (err) {
            return res.status(500).json({ message: err })
        }
    }
}