import { toast } from "react-hot-toast";
import axiosInstance from "@/lib/actions/axios";
import cookies from "js-cookie";
import { GoogleLoginRequest, LoginRequest, RegisterRequest, VerifyOTPRequest } from "@/models/auth";

const prefix = "/auth";

export const authApi = {
    async register(request: RegisterRequest) {
        const response = await axiosInstance.post(`${prefix}/register`, request);
        if (response.status === 201) {
            return response.data.data.account;
        } else {
            toast.error(response.data.error);
            throw new Error(response.data.error);
        }
    },


    async login(request: LoginRequest) {
        const response = await axiosInstance.post(`${prefix}/login`, request);
        if (response.status === 200) {
            return response.data.data.account;
        } else {
            toast.error(response.data.error);
            throw new Error(response.data.error);
        }
    },

    async loginGoogle(request: GoogleLoginRequest) {
        const response = await axiosInstance.post(`${prefix}/login-google`, request);
        if (response.status === 200) {
            cookies.set("auth_token", response.data.data.token);
            return response.data.data.account;
        } else {
            toast.error(response.data.error);
            throw new Error(response.data.error);
        }
    },

    async verifyOTP(request: VerifyOTPRequest) {
        const response = await axiosInstance.post(`${prefix}/verify-otp`, request);
        if (response.status === 200) {
            cookies.set("auth_token", response.data.data.token);
            return response.data.data.account;
        } else {
            toast.error(response.data.error);
            throw new Error(response.data.error);
        }
    },

    async logout() {
        try {
            const response = await axiosInstance.post(`${prefix}/logout`);
            cookies.remove("auth_token");
            return response.data.message;
        } catch (error: any) {
            toast.error("logout error:", error.response?.data || error.message);
            throw error;
        }
    },

    async resendOTP(request: LoginRequest) {
        const response = await axiosInstance.post(`${prefix}/resend-otp`, request);
        if (response.status === 200) {
            return response.data.data.message;
        } else {
            toast.error(response.data.error);
            throw new Error(response.data.error);
        }
    },

    async getCurrentUser() {
        try {
            const response = await axiosInstance.get(`${prefix}/me`);
            return response.data.data;
        } catch (error: any) {
            console.error("getCurrentUser error:", error.response?.data || error.message);
            return null;
        }
    },
}