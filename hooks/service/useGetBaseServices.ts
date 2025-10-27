import { serviceApi } from "@/api/service";
import toast from "react-hot-toast";
import useSWR from "swr";

export function getBaseServices() {
    try {
        const response = useSWR(
            'GET_BASE_SERVICE',
            async () => await serviceApi.getBaseServices(),
            { revalidateOnFocus: false }
        );
        return response;
    } catch (error: any) {
        toast.error("Failed to fetch service: " + error?.message || error?.response?.data);
        throw error;
    }

}