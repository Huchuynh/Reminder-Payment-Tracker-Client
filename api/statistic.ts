import axiosInstance from "@/lib/actions/axios";
import { RenewCancelStatisticRequest, RevenueStatisticRequest } from "@/models/statistic";

const prefix = '/admin/statistics';

export const statisticApi = {
    async getRenewCancelStatistic(params: RevenueStatisticRequest) {
        try {
            const response = await axiosInstance.get(`${prefix}/renew-cancel`, { params });
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    async getRevenueStatistic(params: RevenueStatisticRequest) {
        try {
            const response = await axiosInstance.get(`${prefix}/revenue`, { params });
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    async getTopServiceRevenueStatistic(params: Partial<RevenueStatisticRequest>) {
        try {
            const response = await axiosInstance.get(`${prefix}/top-service/revenue`, { params });
            return response.data;
        } catch (error) {
            throw error;
        }
    },
}