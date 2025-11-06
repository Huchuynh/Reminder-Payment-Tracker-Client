import { useEffect } from "react";
import { onMessage, onMessageListener } from '@/lib/actions/firebase';
import toast from "react-hot-toast";
import { mutate } from "swr";
import { useSWRConfig } from "swr";
import { messaging } from "@/lib/actions/firebase";

export function useNotificationRealtime(onReceive?: (data: any) => void) {
    useEffect(() => {
        const unsubscribe = onMessage(messaging, (payload) => {
            toast("New Notification Received", {
                icon: "🔔",
                duration: 5000,
            });

            console.log("FCM received payload:", payload);
            onReceive?.(payload);

            console.log("🔁 Triggering SWR mutate for notifications...");
        });

        return () => unsubscribe();
    }, [onReceive]);
}
