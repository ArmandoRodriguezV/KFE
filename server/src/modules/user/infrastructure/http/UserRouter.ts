import { Router } from "express";
import { userController, auth } from "../../../../infrastructure/DI/DI.js";

const userRouter = Router();

userRouter.post('/login', userController.login);
userRouter.post('/register', userController.register);
userRouter.get('/profile', auth.handle.bind(auth), userController.getProfile);
userRouter.delete('/logout', auth.handle.bind(auth), userController.logout);

export default userRouter;