import { createContext, useContext, useState, type ReactElement } from "react";
import type { Notification } from "../../domain/models/Notification";

interface NotificationsContextType {
    notifications: Notification[];
    setNotification: (notification: Notification) => void
}

export const NotificationsContext = createContext<NotificationsContextType | null>(null);

export function NotificationsProvider({ children }: { children: ReactElement }) {
    const [notifications, setNotifications] = useState<Notification[]>([]);

    const setNotification = (not: Notification) => {
        setNotifications((prev) => [...prev, not]);
    }

    return (
        <NotificationsContext.Provider value={{ notifications, setNotification }}>
            {children}
        </ NotificationsContext.Provider>
    );
}

export function useNotifications() {
    return useContext(NotificationsContext);
}