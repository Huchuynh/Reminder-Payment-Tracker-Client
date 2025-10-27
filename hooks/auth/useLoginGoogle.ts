import { authApi } from "@/api/auth";
import { GoogleLoginRequest } from "@/models/auth";

export async function loginGoogle(request: GoogleLoginRequest) {
    try {
        const response = await authApi.loginGoogle(request);
        return response;
    } catch (error: any) {
        throw error;
    }
}
