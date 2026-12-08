import { Router } from "express";
import productRouter from "../../modules/product/infrastructure/http/ProductRouter.js";
import orderRouter from "../../modules/order/infrastructure/http/OrderRouter.js";
import dashboardRouter from "../../modules/dashboard/infrastructure/http/DashboardRouter.js";

const router = Router();

router.use('/product', productRouter);
router.use('/order', orderRouter);
router.use('/dashboard', dashboardRouter);

export default router;