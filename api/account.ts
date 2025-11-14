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
    async updateAccountStatus(accountIds: number[], isActive: boolean) {
        try {
            const response = await axiosInstance.post(`${prefix}/status`, {
                account_ids: accountIds,
                is_active: isActive,
            });
            return response.data;
        } catch (error) {
            throw error;
        }
    }
};