import axiosInstance from "@/lib/actions/axios";

const prefix = '/admin/accounts';

export const accountApi = {
    async getAccountWithSubscription(queryParams?: string) {
        try {
            const response = await axiosInstance.get(`${prefix}?${queryParams}`);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    async getSelectableAccounts() {
        try {
            const response = await axiosInstance.get(`${prefix}/selectable`);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
}