
import { useEffect, useState } from "react";
import type { OrderDetail } from "../../../../domain/models/order/OrderDetail";
import { modules } from "../../../../infrastructure/DI/DI";
import { useOrderUpdate } from "../../../../infrastructure/contexts/OrderUpdateContext";
import type { Order } from "../../../../domain/models/order/Order";

export default function OrderCardVM(order: Order, counter: (c: number) => void) {
    const [ordersD, setOrdersD] = useState<OrderDetail[]>([]);
    const { update, setOrder } = useOrderUpdate();

    useEffect(() => {
        loadOrders();
    }, [update, order.id]);

    const loadOrders = async () => {
        const data = await modules.order.getOrderDetailByOrderIdUc.exec(order.id!);
        setOrder(order);
        setOrdersD(data.payload);
        counter(data.payload.length);
    };

    const deleteProductForOrder = async (product_id: number) => {
        const data = await modules.order.updateOrderDetailUc.exec(order.id!, product_id, 0);
        if (!data) return;
        await loadOrders();
        update();
    };

    const addProduct = async (product_id: number, currentAmount: number) => {
        const count = currentAmount + 1;
        const data = await modules.order.updateOrderDetailUc.exec(order.id!, product_id, count);
        if (!data) return;
        update();
    };

    const subProduct = async (product_id: number, currentAmount: number) => {
        const count = currentAmount - 1;
        if (count < 1) return;
        const data = await modules.order.updateOrderDetailUc.exec(order.id!, product_id, count);
        if (!data) return;
        update();
    };

    return { ordersD, deleteProductForOrder, addProduct, subProduct };
}
