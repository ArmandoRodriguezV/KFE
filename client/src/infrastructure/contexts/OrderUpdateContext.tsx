import { createContext, useContext, useState } from 'react';
import type { Order } from '../../domain/models/order/Order';

interface UpdateContextType {
    update: () => void;
    order: Order | null;
    refresh: boolean;
    setOrder: (order: Order | null) => void;
}

const OrderUpdateContext = createContext<UpdateContextType | null>(null);

export function UpdateProvider({ children }: { children: React.ReactNode }) {
    const [refresh, setRefresh] = useState(false);
    const [order, setCurrentOrder] = useState<Order | null>(null);

    const update = () => {
        setRefresh(prev => !prev);
    };

    const setOrder = (currentOrder: Order | null) => {
        setCurrentOrder(currentOrder);
    };

    return (
        <OrderUpdateContext.Provider value={{ update, order, setOrder, refresh }}>
            {children}
        </OrderUpdateContext.Provider>
    );
}

export function useOrderUpdate() {
    const context = useContext(OrderUpdateContext);
    if (!context) throw new Error('UpdateProvider no encontrado');
    return context;
}