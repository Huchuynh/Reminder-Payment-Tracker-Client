import { subscriptionApi } from "@/api/subscription";
import { SubscriptionsApiPagination } from "@/models/api";
import useSWRInfinite from "swr/infinite";
import qs from 'qs';
import toast from "react-hot-toast";
import { prefix } from "@/api/subscription";

export function useGetSubscriptionList(params: SubscriptionsApiPagination) {
    try {
        const response = useSWRInfinite(
            (index: number, previousPageData: any) => {
                if (!params.account_id) return null;

                const page = index + 1;
                const newQuery = {
                    ...params,
                    page: page,
                };

                if (previousPageData) {
                    const { per_page, total } = previousPageData.meta || { per_page: 5, total: 0 };
                    const totalPages = Math.ceil(total / per_page);

                    if (page > totalPages) return null;
                }

                return `${qs.stringify(newQuery)}`;
            },
            async (queryParams: string) => await subscriptionApi.getSubscriptionsByAccount(queryParams),
            { revalidateFirstPage: false }
        );

        return response;
    } catch (error: any) {
        toast.error("Failed to fetch subscriptions: " + error?.message || error?.response?.data);
        throw error;
    }
}