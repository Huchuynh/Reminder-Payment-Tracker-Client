import { toast } from "react-hot-toast";
import axiosInstance from "@/lib/actions/axios";
import cookies from "js-cookie";
import { GoogleLoginRequest, LoginRequest, RegisterRequest, VerifyOTPRequest } from "@/models/auth";

const prefix = "/auth";

export const authApi = {
    async register(request: RegisterRequest) {
        try {
            const response = await axiosInstance.post(`${prefix}/register`, request);
            return response.data;
        } catch (error: any) {
            throw error;
        }
    },


    async login(request: LoginRequest) {
        try {
            const response = await axiosInstance.post(`${prefix}/login`, request);
            return response.data;
        } catch (error: any) {
            throw error;
        }
    },

    async loginGoogle(request: GoogleLoginRequest) {
        try {
            const response = await axiosInstance.post(`${prefix}/login-google`, request);
            cookies.set("auth_token", response.data.data.token);
            return response.data;
        } catch (error: any) {
            throw error;
        }
    },

    async verifyOTP(request: VerifyOTPRequest) {
        try {
            const response = await axiosInstance.post(`${prefix}/verify-otp`, request);
            cookies.set("auth_token", response.data.data.token);
            return response.data;
        } catch (error: any) {
            throw error;
        }
    },

    async logout() {
        try {
            const response = await axiosInstance.post(`${prefix}/logout`);
            cookies.remove("auth_token");
            return response.data.message;
        } catch (error: any) {
            throw error;
        }
    },

    async resendOTP(request: LoginRequest) {
        try {
            const response = await axiosInstance.post(`${prefix}/resend-otp`, request);
            return response.data.message;
        } catch (error: any) {
            throw error;
        }
    },

    async getCurrentUser() {
        try {
            const response = await axiosInstance.get(`${prefix}/me`);
            return response.data.data;
        } catch (error: any) {
            throw error;
        }
    },
}