import { Router } from "express";
import productRouter from "../../modules/product/infrastructure/http/ProductRouter.js";
import userRouter from "../../modules/user/infrastructure/http/UserRouter.js";

const router = Router();

router.use('/user', userRouter)
router.use('/product', productRouter);

export default router;