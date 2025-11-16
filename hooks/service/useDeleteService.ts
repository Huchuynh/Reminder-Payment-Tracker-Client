import { serviceApi } from "@/api/service";

export async function deleteService(serviceIds: number[]) {
    try {
        const response = await serviceApi.deleteService(serviceIds);
        return response.message;
    } catch (error: any) {
        throw error;
    }
}