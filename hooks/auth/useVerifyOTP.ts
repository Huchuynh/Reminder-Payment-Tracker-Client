import { authApi } from "@/api/auth";
import { VerifyOTPRequest } from "@/models/auth";

export async function verifyOTP(request: VerifyOTPRequest) {
    try {
        const response = await authApi.verifyOTP(request);
        return response;
    } catch (error: any) {
        throw error;
    }
}