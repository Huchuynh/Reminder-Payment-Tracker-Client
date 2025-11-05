import { ApiPagination } from "@/models/api";
import useSWRInfinite from "swr/infinite";
import qs from 'qs';
import toast from "react-hot-toast";
import { notificationApi, prefix } from "@/api/notification";

export function useGetAdminNotificationLogList(params: ApiPagination) {
    try {
        const response = useSWRInfinite(
            (index: number, previousPageData: any) => {

                const page = index + 1;
                const newQuery = {
                    ...params,
                    page: page,
                };

                if (previousPageData) {
                    const { per_page, total } = previousPageData.meta || { per_page: 10, total: 0 };
                    const totalPages = Math.ceil(total / per_page);

                    if (page > totalPages) return null;
                }

                return `${prefix}/admin/get?${qs.stringify(newQuery)}`;
            },
            async (url: string) => {
                const res = await notificationApi.getAdminNotificationLogList(url);
                return res;
            },
            {
                revalidateFirstPage: false,
            }
        );

        return response;
    } catch (error: any) {
        toast.error("Failed to fetch notifications: " + error?.message || error?.response?.data);
        throw error;
    }
}