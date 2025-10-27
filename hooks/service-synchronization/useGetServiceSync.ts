import { serviceSyncApi } from "@/api/service-synchronization";
import { ServiceApi } from "@/models/service-api";
import toast from "react-hot-toast";
import useSWR from "swr";

export function getServiceSynchronization(serviceApi: ServiceApi, customer_id: string) {
    try {
        const response = useSWR(
            ['GET_SERVICE_SYNC', customer_id],
            async () => await serviceSyncApi.getServiceSynchronization(serviceApi, customer_id),
            { revalidateOnFocus: false }
        );
        return response;
    } catch (error: any) {
        toast.error("Failed to fetch service sync: " + error?.message || error?.response?.data);
        throw error;
    }

}