import { subscriptionApi } from "@/api/subscription";
import toast from "react-hot-toast";
import useSWR from "swr";

export function useGetSubscriptionHistory(id: number) {
    try {
        const response = useSWR(
            `GET_SUBSCRIPTION_HISTORY_${id}`,
            async () => await subscriptionApi.getSubscriptionHistoryById(id),
            { revalidateOnFocus: false }
        );
        return response;
    } catch (error: any) {
        toast.error("Failed to fetch subscription history: " + error?.message || error?.response?.data);
        throw error;
    }

}