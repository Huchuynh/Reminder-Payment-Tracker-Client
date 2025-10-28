import { serviceSyncApi } from "@/api/service-synchronization";
import { ServiceApi } from "@/models/service-api";
import toast from "react-hot-toast";
import useSWR from "swr";

export function getServiceSynchronization(base_url: string, customer_id: string, enable: boolean = true) {
    try {
        const response = useSWR(
            enable ? ['GET_SERVICE_SYNC', customer_id] : null,
            async () => await serviceSyncApi.getServiceSynchronization(base_url, customer_id),
            { revalidateOnFocus: false }
        );
        return response;
    } catch (error: any) {
        toast.error("Failed to fetch service sync: " + error?.message || error?.response?.data);
        throw error;
    }

}