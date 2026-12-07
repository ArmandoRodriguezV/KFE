import { useEffect, useState } from "react";
import type { Acount } from "../../../../../domain/models/Acount";
import { useOrderUpdate } from "../../../../../infrastructure/contexts/OrderUpdateContext";
import { modules } from "../../../../../infrastructure/DI/DI";
import type { Order, OrderState } from "../../../../../domain/models/Order";
import { getCurrentId, removeCurrentOrderId, setCurrentOrderId } from "../../../../../infrastructure/store/CurrentOrder";

export default function OrdersVM() {
    const { order, update } = useOrderUpdate();
    const [acount, setAcount] = useState<Acount[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        findSingleOrder();
    }, [update]);

    const generateAcount = async () => {
        const orderId = order?.id!;
        const data = await modules.acount.createFinalAcountUc.exec(orderId);
        console.log(data.payload)
        setAcount(data.payload);
    }

    const finaliceOrder = async (state: OrderState) => {
        if (!state) return;
        await modules.order.updateOrderStateUc.exec(order?.id!, state);
        await generateAcount();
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
    };

    return { generateAcount, acount, createNewOrder, finaliceOrder, findSingleOrder, orders };
}