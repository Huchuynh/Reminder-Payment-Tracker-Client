import { serviceApi } from "@/api/service";
import { ServiceRequest } from "@/models/service";

export async function updateService(id: number, request: ServiceRequest) {
    try {
        const response = await serviceApi.updateService(id, request);
        return response;
    } catch (error: any) {
        throw error;
    }
}