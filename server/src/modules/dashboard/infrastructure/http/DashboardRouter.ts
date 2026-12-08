import { Router } from "express";
import { dashboardController } from "../../../../infrastructure/DI/DI.js";

const dashboardRouter = Router();

dashboardRouter.get('/ranking', dashboardController.getTheThreeBest);
dashboardRouter.get('/date', dashboardController.getInfoByDate);
dashboardRouter.get('/history', dashboardController.getProductHistory);

export default dashboardRouter;