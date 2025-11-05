import axiosInstance from "@/lib/actions/axios";
import { RenewCancelStatisticRequest } from "@/models/statistic";

const prefix = '/admin/statistics';

export const statisticApi = {
    async getRenewCancelStatistic(params: RenewCancelStatisticRequest) {
        try {
            const response = await axiosInstance.get(`${prefix}/renew-cancel`, { params });
            return response.data;
        } catch (error) {
            throw error;
        }
    }
}