import { toast } from "react-hot-toast";
import axiosInstance from "@/lib/actions/axios";
import { ServiceRequest } from "@/models/service";

const prefix = "/services";

export const serviceApi = {
    async createService(request: ServiceRequest) {
        const response = await axiosInstance.post(`${prefix}`, request);
        if (response.status === 201) {
            return response.data;
        } else {
            toast.error(response.data.error);
            throw new Error(response.data.error);
        }
    },

    async updateService(id: number, request: ServiceRequest) {
        const response = await axiosInstance.put(`${prefix}/${id}`, request);
        if (response.status === 200) {
            return response.data;
        } else {
            toast.error(response.data.error);
            throw new Error(response.data.error);
        }
    },

    async getService(id: number) {
        const response = await axiosInstance.get(`${prefix}/${id}`);
        if (response.status === 200) {
            return response.data;
        } else {
            toast.error(response.data.error);
            throw new Error(response.data.error);
        }
    },

    async getAllServices(queryParams?: string) {
        const response = await axiosInstance.get(`${prefix}?${queryParams}`);
        if (response.status === 200) {
            return response.data;
        } else {
            toast.error(response.data.error);
            throw new Error(response.data.error);
        }
    },

    async deleteService(id: number) {
        const response = await axiosInstance.delete(`${prefix}/${id}`);
        if (response.status === 200) {
            return response.data;
        } else {
            toast.error(response.data.error);
            throw new Error(response.data.error);
        }
    }
};