import { statisticApi } from "@/api/statistic";
import { RevenueStatisticRequest } from "@/models/statistic";
import toast from "react-hot-toast";
import useSWR from "swr";

export function useGetTopServiceRevenueStatistic(params: Partial<RevenueStatisticRequest>) {
    try {
        const response = useSWR(
            ['GET__TOP_SERVICE_REVENUE_STATISTIC', params],
            async () => await statisticApi.getTopServiceRevenueStatistic(params),
            { revalidateOnFocus: false }
        );
        return response;
    } catch (error: any) {
        toast.error("Failed to fetch top service revenue statistics: " + error?.message || error?.response?.data);
        throw error;
    }
}