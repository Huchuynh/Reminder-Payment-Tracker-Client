import axiosInstance from "@/lib/actions/axios";
import { MomoPaymentRequest } from "@/models/momo";

const prefix = '/momo';

export const momoApi = {
    async createPayment(request: MomoPaymentRequest) {
        try {
            const response = await axiosInstance.post(`${prefix}/pay`, request);
            return response.data;
        } catch (error) {
            throw error;
        }
    }
}