import { useEffect } from "react";
import { onMessage, onMessageListener } from '@/lib/actions/firebase';
import toast from "react-hot-toast";
import { messaging } from "@/lib/actions/firebase";
import { swrInfinite } from "@/stores/infiniteStore";
import { Notification } from "@/models/notification";
import { formatDistanceToNow } from "date-fns";

export function useNotificationRealtime(onReceive?: (data: any) => void) {
    const { getData, mutate } = swrInfinite
    useEffect(() => {
        const unsubscribe = onMessage(messaging, (payload) => {
            toast("New Notification Received", {
                icon: "🔔",
                duration: 5000,
            });
            onReceive?.(payload);

            const notification: Notification = {
                id: payload.messageId,
                notifiable: {},
                notification_data: JSON.parse(payload.data!.notification_data),
                read_at: null,
                sent_at: payload.data!.created_at,
                created_at: formatDistanceToNow(new Date(payload.data!.created_at), { addSuffix: true }),
            }

            swrInfinite.mutate("notifications", (pages: any[]) => {
                pages[0].data.unshift(notification)
                return pages;
            }, false);
        });

        return () => unsubscribe();
    }, [onReceive]);
}
