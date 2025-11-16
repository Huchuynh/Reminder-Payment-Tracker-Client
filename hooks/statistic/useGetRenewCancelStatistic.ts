import { statisticApi } from "@/api/statistic";
import { RenewCancelStatisticRequest, RevenueStatisticRequest } from "@/models/statistic";
import toast from "react-hot-toast";
import useSWR from "swr";

export function useGetRenewCancelStatistic(params: RevenueStatisticRequest, enable: boolean = true) {
    try {
        const response = useSWR(
            enable ? ['GET_RENEW_CANCEL_STATISTIC', params] : null,
            async () => await statisticApi.getRenewCancelStatistic(params),
            { revalidateOnFocus: false }
        );
        return response;
    } catch (error: any) {
        toast.error("Failed to fetch renewal/cancellation statistics: " + error?.message || error?.response?.data);
        throw error;
    }
}