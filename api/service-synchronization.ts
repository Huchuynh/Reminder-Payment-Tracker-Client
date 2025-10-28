import axiosInstance from "@/lib/actions/axios";
import { ServiceApi } from "@/models/service-api";

export const serviceSyncApi = {
    async getServiceSynchronization(base_url: string, customer_id: string) {
        try {
            const response = await axiosInstance.get(`${base_url}${customer_id}`);
            return response.data;
        } catch (error) {
            throw error;
        }
    }
}