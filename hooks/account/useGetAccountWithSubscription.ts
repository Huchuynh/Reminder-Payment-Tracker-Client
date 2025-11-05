import { accountApi } from "@/api/account";
import { AccountApiPagination } from "@/models/api";
import useSWR from "swr";
import qs from 'qs';
import toast from "react-hot-toast";

export function useGetAccountWithSubscription(query: AccountApiPagination) {
    try {
        const response = useSWR(
            ['GET_ACCOUNT_WITH_SUBSCRIPTION', query],
            async () => await accountApi.getAccountWithSubscription(qs.stringify(query)),
            { revalidateOnFocus: false }
        );
        return response;
    } catch (error: any) {
        toast.error("Failed to fetch accounts: " + error?.message || error?.response?.data);
        throw error;
    }
}