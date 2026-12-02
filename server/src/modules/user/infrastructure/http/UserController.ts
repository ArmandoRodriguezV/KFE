import type { Request, Response } from "express";
import type { LoginUc } from "../../application/LoginUc.js";
import type { RegisterUc } from "../../application/RegisterUc.js";

export class UserController {
    constructor(
        private loginUc: LoginUc,
        private registerUc: RegisterUc
    ) { }

    register = async (req: Request, res: Response) => {
        try {
            const { username, password, rol, name } = req.body;
            await this.registerUc.exec({ name, password, rol, username });
            return res.status(200).json({ message: 'usuario creado satisfactoriamente' })
        } catch (err) {
            return res.status(500).json({ message: err })
        }
    }

    login = async (req: Request, res: Response) => {
        try {
            const { username, password } = req.body;
            const token = await this.loginUc.exec(username, password);
            if (!token) return res.status(401).json({ message: 'credenciales invalidas' });

            return res.status(200).json({ message: 'Login', token });
        } catch (err) {
            console.error(err)
            return res.status(500).json({ message: err });
        }
    }
}