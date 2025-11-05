import axiosInstance from "@/lib/actions/axios";
import { Subscription, SubscriptionStatus } from "@/models/subscription";

export const prefix = "/notifications";

export const notificationApi = {
    async getNotificationList(url: string) {
        try {
            const response = await axiosInstance.get(url);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    async getAdminNotificationLogList(url: string) {
        try {
            const response = await axiosInstance.get(url);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    async sendReminder(subscription: Subscription) {
        try {
            const response = await axiosInstance.post(`${prefix}/admin/send-reminder`, {
                subscription_id: subscription.id,
                status: subscription.status
            });
            return response.data;
        } catch (error) {
            throw error;
        }
    },
};