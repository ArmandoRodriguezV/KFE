import { Router } from "express";
import { orderController } from "../../../../infrastructure/DI/DI.js";

const orderRouter = Router();

orderRouter.post("/create", orderController.createNewOrder);
orderRouter.get("/all", orderController.getAllOrders);
orderRouter.post("/add-product", orderController.addProductForOrder);
orderRouter.put("/update-product", orderController.updateProductOrder);
orderRouter.get("/acount", orderController.generateAcount);

export default orderRouter;