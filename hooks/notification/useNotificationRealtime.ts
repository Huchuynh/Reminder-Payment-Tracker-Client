import { useEffect } from "react";
import { onMessageListener } from '@/lib/actions/firebase';
import toast from "react-hot-toast";
import { mutate } from "swr";
import { useSWRConfig } from "swr";

export function useNotificationRealtime(onReceive?: (data: any) => void) {


    const { cache } = useSWRConfig();

    useEffect(() => {
        const listen = async () => {
            try {
                const payload: any = await onMessageListener();

                toast("New Notification Received", {
                    icon: "🔔",
                    duration: 5000,
                });

                if (onReceive) onReceive(payload);

                console.log("🔁 Triggering SWR mutate for notifications...");
                // mutate(
                //     (key: string) => key.startsWith("$inf$/notifications"),
                //     (pages: any) => {
                //         if (!pages) return pages;

                //         console.log(pages);

                //         const newNotification = {
                //             id: payload.data?.id || "",
                //             notifiable_id: payload.data?.notifiable_id || 0,
                //             notification_data: {
                //                 subscription_id: payload.data?.subscription_id || 0,
                //                 service_name: payload.data?.service_name || "",
                //                 service_icon: payload.data?.service_icon || "",
                //                 message: payload.data?.message || "",
                //                 end_date: payload.data?.end_date || "",
                //             },
                //             read_at: payload.data?.read_at || null,
                //             created_at: payload.data?.created_at || "",
                //         };

                //         const updatedPages = [...pages];
                //         updatedPages[0] = {
                //             ...pages[0],
                //             data: [newNotification, ...pages[0].data],
                //         };
                //         return updatedPages;
                //     }, false);
            } catch (err) {
                console.error("FCM listener error:", err);
                toast.error("Failed to receive notification");
            }
        };

        listen();
    }, [onReceive]);
}
