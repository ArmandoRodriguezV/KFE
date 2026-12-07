import { Router } from "express";
import { productController } from '../../../../infrastructure/DI/DI.js'
const productRouter = Router();

productRouter.post('/add', productController.addNewProduct);
productRouter.get('/all', productController.getAllProducts);
productRouter.get('/find', productController.getProductById);
productRouter.put('/update-product', productController.updateProduct);

export default productRouter;