import { authApi } from "@/api/auth";
import { LoginRequest } from "@/models/auth";

export async function resendOTP(request: LoginRequest) {
    try {
        const response = await authApi.resendOTP(request);
        return response;
    } catch (error: any) {
        throw error;
    }
}