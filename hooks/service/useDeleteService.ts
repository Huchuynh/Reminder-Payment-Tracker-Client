import { serviceApi } from "@/api/service";

export async function deleteService(id: number) {
    try {
        const response = await serviceApi.deleteService(id);
        return response.message;
    } catch (error: any) {
        throw error;
    }
}