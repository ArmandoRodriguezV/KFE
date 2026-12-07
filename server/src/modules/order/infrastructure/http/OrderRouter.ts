import { Router } from "express";
import { orderController } from "../../../../infrastructure/DI/DI.js";

const orderRouter = Router();

orderRouter.post("/create", orderController.createNewOrder);
orderRouter.get("/all", orderController.getAllOrders);
orderRouter.get("/order", orderController.getOrder);
orderRouter.post("/add-product", orderController.addProductForOrder);
orderRouter.put("/update-product", orderController.updateProductOrder);
orderRouter.get("/acount", orderController.generateAcount);
orderRouter.patch("/update-state", orderController.updateOrderState);
orderRouter.get("/order-detail", orderController.getOrderDetailByOrderId);

export default orderRouter;