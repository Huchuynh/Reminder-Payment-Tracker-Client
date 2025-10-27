import { subscriptionApi } from "@/api/subscription";
import toast from "react-hot-toast";
import useSWR from "swr";

export function getSubscription(id: number) {
    try {
        const response = useSWR(
            ['GET_SUBSCRIPTION', id],
            async () => await subscriptionApi.getSubscription(id),
            { revalidateOnFocus: false }
        );
        return response;
    } catch (error: any) {
        toast.error("Failed to fetch subscription: " + error?.message || error?.response?.data);
        throw error;
    }

}