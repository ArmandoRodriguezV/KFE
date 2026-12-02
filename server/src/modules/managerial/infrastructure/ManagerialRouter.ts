import { Router } from "express";
import { managerialController } from '../../../infrastructure/DI/DI.js';

const managerialRouter = Router();

managerialRouter.post('/add', managerialController.addNewProduct);
managerialRouter.get('/all', managerialController.getAllProducts);
managerialRouter.get('/find', managerialController.getProductById);

export default managerialRouter;