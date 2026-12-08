import { GetInfoByDateUc } from "../../modules/dashboard/application/GetInfoByDateUc.js";
import { GetProductHistoryUc } from "../../modules/dashboard/application/GetProductHistoryUc.js";
import { GetTheThreeBestUc } from "../../modules/dashboard/application/GetTheThreeBestUc.js";
import { DashboardController } from "../../modules/dashboard/infrastructure/http/DashboardController.js";
import { DashboardRepositoryMySQL } from "../../modules/dashboard/infrastructure/persistence/DashboardRepositoryMySQL.js";
import { AddProductForOrderUc } from "../../modules/order/application/AddProductForOrderUc.js";
import { CreateNewOrderUc } from "../../modules/order/application/CreateNewOrderUc.js";
import { GenerateAcountUc } from "../../modules/order/application/GenerateAcountUc.js";
import { GetAllOrdersUc } from "../../modules/order/application/GetAllOrdersUc.js";
import { GetOrderDetailByOrderIdUc } from "../../modules/order/application/GetOrderDetailByOrderIdUc.js";
import { GetOrderUc } from "../../modules/order/application/GetOrderUc.js";
import { UpdateOrderStateUc } from "../../modules/order/application/UpdateOrderStateUc.js";
import { UpdateProductOrderUc } from "../../modules/order/application/UpdateProductOrderUc.js";
import { OrderController } from "../../modules/order/infrastructure/http/OrderController.js";
import { OrderRepositoryMySQL } from "../../modules/order/infrastructure/persistence/OrderRepositoryMySQL.js";
import { AddNewProductUc } from "../../modules/product/application/AddNewProdcutUc.js";
import { GetAllProductsUc } from "../../modules/product/application/GetAllProductsUc.js";
import { GetProductByIdYc } from "../../modules/product/application/GetProductByIdUc.js";
import { UpdateProductUc } from "../../modules/product/application/UpdateProductUc.js";
import { ProductController } from "../../modules/product/infrastructure/http/ProductController.js";
import { ProductRepositoryMySQL } from "../../modules/product/infrastructure/persistence/ProductRepositoryMySQL.js";

// Repositories
const productRepo = new ProductRepositoryMySQL();
const orderRepo = new OrderRepositoryMySQL();
const dashboardRepo = new DashboardRepositoryMySQL();

// Use Cases
/* ====== Product ====== */
const addNewProductUc = new AddNewProductUc(productRepo);
const getAllProductsUc = new GetAllProductsUc(productRepo);
const getProductById = new GetProductByIdYc(productRepo);
const updateProductUc = new UpdateProductUc(productRepo);

/* ====== Order ====== */
const createNewOrderUc = new CreateNewOrderUc(orderRepo);
const getAllOrdersUc = new GetAllOrdersUc(orderRepo);
const addProductForOrderUc = new AddProductForOrderUc(orderRepo, productRepo);
const updateProductOrderUc = new UpdateProductOrderUc(orderRepo, productRepo);
const generateAcountUc = new GenerateAcountUc(orderRepo);
const updateOrderStateUc = new UpdateOrderStateUc(orderRepo);
const getOrderUc = new GetOrderUc(orderRepo);
const getOrderDetailByOrderIdUc = new GetOrderDetailByOrderIdUc(orderRepo);

/* ====== Dashboard ====== */
const getTheThreeBestUc = new GetTheThreeBestUc(dashboardRepo);
const getInfoByDateUc = new GetInfoByDateUc(dashboardRepo);
const getProductHistoryUc = new GetProductHistoryUc(dashboardRepo);

// Controllers
const productController = new ProductController(
    addNewProductUc, getAllProductsUc, getProductById,
    updateProductUc);

const orderController = new OrderController(
    createNewOrderUc, getAllOrdersUc, getOrderUc,
    addProductForOrderUc, updateProductOrderUc, generateAcountUc,
    updateOrderStateUc, getOrderDetailByOrderIdUc
);

const dashboardController = new DashboardController(
    getTheThreeBestUc, getInfoByDateUc, getProductHistoryUc);

// Exports
export {
    productController,
    orderController,
    dashboardController
}