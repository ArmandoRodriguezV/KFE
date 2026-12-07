import { CreateFinalAcountUc } from "../../application/acount/CreateFinalAcountUc";
import { AddOrderDetailUc } from "../../application/order/AddOrderDetailUc";
import { CreateNewOrderUc } from "../../application/order/CreateNewOrderUc";
import { GetAllOrdersUc } from "../../application/order/GetAllOrdersUc";
import { GetOrderDetailByOrderIdUc } from "../../application/order/GetOrderDetailByOrderIdUc";
import { GetOrderUc } from "../../application/order/GetOrderUc";
import { UpdateOrderDetailUc } from "../../application/order/UpdateOrderDetailUc";
import { UpdateOrderStateUc } from "../../application/order/UpdateOrderStateUc";
import { AddNewProductUc } from "../../application/product/AddNewProductUc";
import { GetAllProductsUc } from "../../application/product/GetAllProductsUc";
import { UpdateProdcutUc } from "../../application/product/UpdateProdcutUc";
import { AcountRepositoryImpl } from "../modules/acount/AcountRepositoryImpl";
import { OrderRepositoryImpl } from "../modules/orders/OrderRepositoryImpl";
import { ProductRepositoryImpl } from "../modules/product/ProductRepositoryImpl";

// repositories
const productRepo = new ProductRepositoryImpl();
const orderRepo = new OrderRepositoryImpl();
const acountRepo = new AcountRepositoryImpl();

// Use cases
// == Products ==
const getAllProductsUc = new GetAllProductsUc(productRepo);
const addNewProductUc = new AddNewProductUc(productRepo);
const updateProductUc = new UpdateProdcutUc(productRepo);

// == Orders ==
const createNewOrderUc = new CreateNewOrderUc(orderRepo);
const getOrderUc = new GetOrderUc(orderRepo);
const getAllOrdersUc = new GetAllOrdersUc(orderRepo);
const getOrderDetailByOrderIdUc = new GetOrderDetailByOrderIdUc(orderRepo);
const updateOrderDetailUc = new UpdateOrderDetailUc(orderRepo);
const addOrderDetailUc = new AddOrderDetailUc(orderRepo);
const updateOrderStateUc = new UpdateOrderStateUc(orderRepo)

// == Acount ==
const createFinalAcountUc = new CreateFinalAcountUc(acountRepo);

export const modules = {
    product: {
        getAllProductsUc,
        addNewProductUc,
        updateProductUc
    },
    order: {
        createNewOrderUc,
        getOrderUc,
        getAllOrdersUc,
        getOrderDetailByOrderIdUc,
        updateOrderDetailUc,
        addOrderDetailUc,
        updateOrderStateUc
    },
    acount: {
        createFinalAcountUc
    }
}