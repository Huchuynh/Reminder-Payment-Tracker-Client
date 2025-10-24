import axiosInstance from "@/lib/actions/axios";
import { SubscriptionRequest } from "@/models/subscription";

export const prefix = "/subscriptions";

export const subscriptionApi = {
    async createSubscription(request: SubscriptionRequest) {
        try {
            const response = await axiosInstance.post(`${prefix}`, request);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    async updateSubscription(id: number, request: SubscriptionRequest) {
        try {
            const response = await axiosInstance.put(`${prefix}/${id}`, request);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    async getSubscription(id: number) {
        try {
            const response = await axiosInstance.get(`${prefix}/${id}`);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    async getSubscriptionsByAccount(queryParams?: string) {
        try {
            const response = await axiosInstance.get(`${prefix}?${queryParams}`);
            return response.data;
        } catch (error) {
            throw error;
        }
    }
};
