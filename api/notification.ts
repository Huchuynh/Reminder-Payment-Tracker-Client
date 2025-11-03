import axiosInstance from "@/lib/actions/axios";

export const prefix = "/notifications";

export const notificationApi = {
    async getNotificationList(url: string) {
        try {
            const response = await axiosInstance.get(url);
            return response.data;
        } catch (error) {
            throw error;
        }
    }
}