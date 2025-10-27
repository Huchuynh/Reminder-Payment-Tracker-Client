import { authApi } from "@/api/auth";
import { RegisterRequest } from "@/models/auth";

export async function register(request: RegisterRequest) {
    try {
        const response = await authApi.register(request);
        return response;
    } catch (error: any) {
        throw error;
    }
}