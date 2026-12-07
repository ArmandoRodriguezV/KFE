import { useEffect, useState } from "react";
import type { OrderDetail } from "../../../../domain/models/OrderDetail";
import { modules } from "../../../../infrastructure/DI/DI";
import { useOrderUpdate } from "../../../../infrastructure/contexts/OrderUpdateContext";

export default function OrderCardVM(id: number) {
    const [ordersD, setOrdersD] = useState<OrderDetail[]>([]);
    const { update } = useOrderUpdate();

    useEffect(() => {
        loadOrders();
    }, [update]);

    const loadOrders = async () => {
        const data = await modules.order.getOrderDetailByOrderIdUc.exec(id);
        setOrdersD(data.payload);
    }

    const deleteProductForOrder = async (product_id: number) => {
        const data = await modules.order.updateOrderDetailUc.exec(id, product_id, 0);
        if (!data) return;
        await loadOrders();
    }

    const addProduct = async (product_id: number, currentAmount: number) => {
        const count = currentAmount + 1;
        const data = await modules.order.updateOrderDetailUc.exec(id, product_id, count);
        if (!data) return;
        await loadOrders();
    }

    const subProduct = async (product_id: number, currentAmount: number) => {
        const count = currentAmount - 1;
        if (count < 1) return;
        const data = await modules.order.updateOrderDetailUc.exec(id, product_id, count);
        if (!data) return;
        await loadOrders();
    }

    return { ordersD, deleteProductForOrder, addProduct, subProduct }
}