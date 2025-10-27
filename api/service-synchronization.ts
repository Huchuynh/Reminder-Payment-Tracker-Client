import axiosInstance from "@/lib/actions/axios";
import { ServiceApi } from "@/models/service-api";

export const serviceSyncApi = {
    async getServiceSynchronization(serviceApi: ServiceApi, customer_id: string) {
        try {
            const response = await axiosInstance.get(`${serviceApi.base_url}${customer_id}`);
            return response.data;
        } catch (error) {
            throw error;
        }
    }
}