import { Router } from "express";
import { userController } from "../../../../infrastructure/DI/DI.js";

const userRouter = Router();

userRouter.post('/login', userController.login);
userRouter.post('/register', userController.register);

export default userRouter;