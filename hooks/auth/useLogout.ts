import { authApi } from "@/api/auth";

export async function logout() {
    try {
        const response = await authApi.logout();
        return response;
    } catch (error: any) {
        throw error;
    }
}
