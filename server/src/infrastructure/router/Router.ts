import { Router } from "express";
import productRouter from "../../modules/managerial/infrastructure/ProductRouter.js";

const router = Router();

router.use('/product', productRouter);

export default router;