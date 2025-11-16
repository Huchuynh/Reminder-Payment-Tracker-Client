import { toast } from "react-hot-toast";
import axiosInstance from "@/lib/actions/axios";
import { ServiceRequest } from "@/models/service";

const prefix = "/services";

export const serviceApi = {
    async createService(request: ServiceRequest) {
        try {
            const response = await axiosInstance.post(`${prefix}`, request);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    async updateService(id: number, request: ServiceRequest) {
        try {
            const response = await axiosInstance.put(`${prefix}/${id}`, request);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    async getService(id: number) {
        try {
            const response = await axiosInstance.get(`${prefix}/${id}`);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    async getAllServices(queryParams?: string) {
        try {
            const response = await axiosInstance.get(`${prefix}?${queryParams}`);

            return response.data;
        } catch (error) {
            throw error;
        }
    },

    async getBaseServices() {
        try {
            const response = await axiosInstance.get(`${prefix}/filter/base`);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    async deleteService(serviceIds: number[]) {
        try {
            const response = await axiosInstance.delete(`${prefix}`, {
                data: {
                    service_ids: serviceIds
                }
            });
            return response.data;
        } catch (error) {
            throw error;
        }
    }
};
