import { authApi } from "@/api/auth";
import { LoginRequest } from "@/models/auth";

export async function login(request: LoginRequest) {
    try {
        const response = await authApi.login(request);
        return response;
    } catch (error: any) {
        throw error;
    }
}