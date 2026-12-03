import type { Request, Response } from "express";
import type { LoginUc } from "../../application/LoginUc.js";
import type { RegisterUc } from "../../application/RegisterUc.js";
import { apiResponse } from "../../../../infrastructure/responses/Responses.js";
import type { GetUserByUsernameUc } from "../../application/GetUserByUsernameUc.js";

export class UserController {
    constructor(
        private loginUc: LoginUc,
        private registerUc: RegisterUc,
        private getUserByUsernameUc: GetUserByUsernameUc
    ) { }

    register = async (req: Request, res: Response) => {
        try {
            const { username, password, rol, name } = req.body;
            const token = await this.registerUc.exec({ name, password, rol, username });
            if (!token) return;

            return res.status(200).json(apiResponse.success("Usuario registrado satisfactoriamente", { token }))
        } catch (err) {
            return res.status(500).json(apiResponse.error((err as Error).message));
        }
    }

    login = async (req: Request, res: Response) => {
        try {
            const { username, password } = req.body;
            const token = await this.loginUc.exec(username, password);
            if (!token) return res.status(401).json(apiResponse.warning("Credenciales invalidas", 401));

            return res.status(200).json(apiResponse.success("Login", { token }));
        } catch (err) {
            return res.status(500).json(apiResponse.error((err as Error).message));
        }
    }

    getProfile = async (req: Request, res: Response) => {
        try {
            const username = req.user?.username;
            const user = await this.getUserByUsernameUc.exec(username!);

            return res.status(200).json(apiResponse.success("", user));
        } catch (err) {
            return res.status(500).json(apiResponse.error((err as Error).message));
        }
    }
}