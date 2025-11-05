import { subscriptionApi } from "@/api/subscription";
import { AccountApiPagination, SubscriptionsApiPagination } from "@/models/api";
import useSWR from "swr";
import qs from 'qs';
import toast from "react-hot-toast";

export function useGetSubscriptionPagination(query: SubscriptionsApiPagination) {
    try {
        const response = useSWR(
            ['GET_SUBSCRIPTION_PAGINATION', query],
            async () => await subscriptionApi.getSubscriptionsByAccount(qs.stringify(query)),
            { revalidateOnFocus: false }
        );
        return response;
    } catch (error: any) {
        toast.error("Failed to fetch subscriptions pagination: " + error?.message || error?.response?.data);
        throw error;
    }
}