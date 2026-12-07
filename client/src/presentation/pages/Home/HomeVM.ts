import { useEffect, useState } from "react";
import type { Product } from "../../../domain/models/Product";
import { modules } from "../../../infrastructure/DI/DI";
import type { Order } from "../../../domain/models/Order";
import { removeCurrentOrderId, setCurrentOrderId } from "../../../infrastructure/store/CurrentOrder";

export default function HomeVM() {
    const [products, setProducts] = useState<Product[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        reloadHome()
    }, []);

    const reloadHome = async () => {
        await loadProducts();
        await loadLastOrder();
    }

    const loadProducts = async () => {
        const data = await modules.product.getAllProductsUc.exec();
        setProducts(data.payload);
    }

    const loadLastOrder = async () => {
        const data = await modules.order.getAllOrdersUc.exec(1, 1);
        if (!data.payload) {
            removeCurrentOrderId();
            return;
        }

        setOrders(data.payload);
        setCurrentOrderId(data.payload[0].id);
    }

    const findSingleOrder = async (id: number) => {
        setOrders([]);

        if (!id) {
            removeCurrentOrderId();
            await loadLastOrder();
            return;
        }

        const data = await modules.order.getOrderUc.exec(id);

        if (!data.payload) {
            removeCurrentOrderId();
            return;
        }

        setOrders([data.payload]);
        setCurrentOrderId(data.payload.id);
    };

    return { products, orders, findSingleOrder, reloadHome }
}