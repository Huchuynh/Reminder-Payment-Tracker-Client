import { serviceApi } from "@/api/service";
import { ApiPagination } from "@/models/api";
import useSWR from "swr";
import qs from 'qs';
import toast from "react-hot-toast";

export function getAllServices(query: ApiPagination) {
    try {
        const response = useSWR(
            ['GET_ALL_SERVICES', query],
            async () => await serviceApi.getAllServices(qs.stringify(query)),
            { revalidateOnFocus: false }
        );
        return response;
    } catch (error: any) {
        toast.error("Failed to fetch services: " + error?.message || error?.response?.data);
        throw error;
    }
}