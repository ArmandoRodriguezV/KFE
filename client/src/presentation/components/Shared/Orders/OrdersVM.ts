import { useEffect, useState } from "react";
import { useOrderUpdate } from "../../../../infrastructure/contexts/OrderUpdateContext";
import type { Acount } from "../../../../domain/models/acount/Acount";
import type { Order, OrderState } from "../../../../domain/models/order/Order";
import { modules } from "../../../../infrastructure/DI/DI";
import { getCurrentId, removeCurrentOrderId, setCurrentOrderId } from "../../../../infrastructure/store/CurrentOrder";

export default function OrdersVM() {
    const { order, update } = useOrderUpdate();
    const [acount, setAcount] = useState<Acount[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [allOrders, setAllOrders] = useState<Order[]>([]);

    useEffect(() => {
        findSingleOrder();
        getAllOrdersUc();
    }, [update]);

    const generateAcount = async () => {
        const orderId = order?.id!;
        const data = await modules.acount.createFinalAcountUc.exec(orderId);
        setAcount(data.payload);
    }

    const finaliceOrder = async (state: OrderState) => {
        if (!state || !order?.id) return;

        await modules.order.updateOrderStateUc.exec(order.id, state);
        await generateAcount();
        await getAllOrdersUc();
        await findSingleOrder(order.id);
        update();
    }

    const createNewOrder = async () => {
        await modules.order.createNewOrderUc.exec();
        await loadLastOrder();
    }

    const loadLastOrder = async () => {
        const data = await modules.order.getAllOrdersUc.exec(1, 1);
        if (!data.payload) {
            removeCurrentOrderId();
            return;
        }
        setOrders(data.payload);
        setCurrentOrderId(data.payload[0].id);
        update();
    }

    const getAllOrdersUc = async () => {
        const data = await modules.order.getAllOrdersUc.exec(1, 100);
        setAllOrders(data.payload);
    }

    const findSingleOrder = async (id: number = getCurrentId()) => {
        if (!id) {
            removeCurrentOrderId();
            await loadLastOrder();
            return;
        }

        const data = await modules.order.getOrderUc.exec(id);

        if (!data.payload) {
            removeCurrentOrderId();
            setOrders([]);
            return;
        }

        setOrders([data.payload]);
        setCurrentOrderId(data.payload.id);
        await generateAcount();
    }

    return { generateAcount, acount, createNewOrder, finaliceOrder, findSingleOrder, orders, allOrders, order };
}