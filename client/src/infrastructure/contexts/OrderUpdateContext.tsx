import { createContext, useContext, useState } from 'react';

interface UpdateContextType {
    update: () => void;
}

const OrderUpdateContext = createContext<UpdateContextType | null>(null);

export function UpdateProvider({ children }: { children: React.ReactNode }) {
    const [_refresh, setRefresh] = useState(false);

    const update = () => {
        setRefresh(prev => !prev);
    };

    return (
        <OrderUpdateContext.Provider value={{ update }}>
            {children}
        </OrderUpdateContext.Provider>
    );
}

export function useOrderUpdate() {
    const context = useContext(OrderUpdateContext);
    if (!context) throw new Error('UpdateProvider no encontrado');
    return context;
}