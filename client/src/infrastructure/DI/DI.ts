import { AddOrderDetailUc } from "../../application/order/AddOrderDetailUc";
import { CreateNewOrderUc } from "../../application/order/CreateNewOrderUc";
import { GetAllOrdersUc } from "../../application/order/GetAllOrdersUc";
import { GetOrderDetailByOrderIdUc } from "../../application/order/GetOrderDetailByOrderIdUc";
import { GetOrderUc } from "../../application/order/GetOrderUc";
import { UpdateOrderDetailUc } from "../../application/order/UpdateOrderDetailUc";
import { GetAllProductsUc } from "../../application/product/GetAllProductsUc";
import { OrderRepositoryImpl } from "../modules/orders/OrderRepositoryImpl";
import { ProductRepositoryImpl } from "../modules/product/ProductRepositoryImpl";

// repositories
const productRepo = new ProductRepositoryImpl();
const orderRepo = new OrderRepositoryImpl();

// Use cases
// == Products ==
const getAllProductsUc = new GetAllProductsUc(productRepo);

// == Orders ==
const createNewOrderUc = new CreateNewOrderUc(orderRepo);
const getOrderUc = new GetOrderUc(orderRepo);
const getAllOrdersUc = new GetAllOrdersUc(orderRepo);
const getOrderDetailByOrderIdUc = new GetOrderDetailByOrderIdUc(orderRepo);
const updateOrderDetailUc = new UpdateOrderDetailUc(orderRepo);
const addOrderDetailUc = new AddOrderDetailUc(orderRepo);

export const modules = {
    product: {
        getAllProductsUc
    },
    order: {
        createNewOrderUc,
        getOrderUc,
        getAllOrdersUc,
        getOrderDetailByOrderIdUc,
        updateOrderDetailUc,
        addOrderDetailUc
    }
}