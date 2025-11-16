import { ApiPagination } from "@/models/api";
import useSWR from "swr";
import qs from 'qs';
import toast from "react-hot-toast";
import { subscriptionApi } from "@/api/subscription";

export function useGetSubscriptionByService(serviceId: number, query: ApiPagination) {
    try {
        const response = useSWR(
            ['GET_SUBSCRIPTIONS_BY_SERVICE', serviceId, query],
            async () => await subscriptionApi.getSubscriptionsByService(serviceId, qs.stringify(query)),
            { revalidateOnFocus: false }
        );
        return response;
    } catch (error: any) {
        toast.error("Failed to fetch services: " + error?.message || error?.response?.data);
        throw error;
    }
}