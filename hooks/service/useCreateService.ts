import { serviceApi } from "@/api/service";
import { ServiceRequest } from "@/models/service";

export async function createService(request: ServiceRequest) {
    try {
        const response = await serviceApi.createService(request);
        return response;
    } catch (error: any) {
        throw error;
    }
}