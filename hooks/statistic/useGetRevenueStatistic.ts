import { statisticApi } from "@/api/statistic";
import { RevenueStatisticRequest } from "@/models/statistic";
import toast from "react-hot-toast";
import useSWR from "swr";

export function useGetRevenueStatistic(params: RevenueStatisticRequest, enable: boolean = true) {
    try {
        const response = useSWR(
            enable ? ['GET_REVENUE_STATISTIC', params] : null,
            async () => await statisticApi.getRevenueStatistic(params),
            { revalidateOnFocus: false }
        );
        return response;
    } catch (error: any) {
        toast.error("Failed to fetch revenue statistics: " + error?.message || error?.response?.data);
        throw error;
    }
}