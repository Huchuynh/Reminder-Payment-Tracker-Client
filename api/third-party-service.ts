import { HTTP_METHODS } from "@/constants";
import { SubscriptionAdapterFactory } from "@/factories/SubscriptionAdapterFactory";
import axiosInstance from "@/lib/actions/axios";
import { Service } from "@/models/service";
import { ServiceApi } from "@/models/service-api";

const getServiceApiBaseUrl = (method: string, service: Service) => {
    const api = service.service_apis?.find((api: ServiceApi) => api.method === method);
    return api?.base_url ?? "";
}

export const thirdPartyServiceApi = {
    async getThirdPartyServices(service: Service, email: string) {
        try {
            const baseUrl = getServiceApiBaseUrl(HTTP_METHODS.POST, service);

            if (!baseUrl) {
                throw new Error("Service has no API with the specified method.");
            }
            const response = await axiosInstance.post(`${baseUrl}`, { email });

            const subscriptionAdapter = SubscriptionAdapterFactory.createAdapter(service.id);
            const normalizedData = subscriptionAdapter.normalizeData(response.data.data);

            return normalizedData;
        } catch (error) {
            throw error;
        }
    }
}