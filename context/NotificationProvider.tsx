import React, { createContext, useContext, useState, useCallback } from "react";
import { useNotificationRealtime } from "@/hooks/notification/useNotificationRealtime";

type NotificationContextType = {
    newCount: number;
    // markAsRead: () => void;
    increment: () => void;
};

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider = ({ children }: { children: React.ReactNode }) => {
    const [newCount, setNewCount] = useState(0);

    const increment = useCallback(() => setNewCount((prev) => prev + 1), []);
    // const markAsRead = useCallback(() => setNewCount(0), []);

    // Hook realtime FCM listener
    useNotificationRealtime(increment);

    return (
        <NotificationContext.Provider value={{ newCount, increment }}>
            {children}
        </NotificationContext.Provider>
    );
};

export const useNotificationContext = () => {
    const context = useContext(NotificationContext);
    if (!context) throw new Error("useNotificationContext must be used inside NotificationProvider");
    return context;
};
