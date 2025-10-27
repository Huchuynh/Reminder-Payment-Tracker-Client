import { serviceApi } from "@/api/service";
import toast from "react-hot-toast";
import useSWR from "swr";

export function getService(id: number) {
        try {
            const response = useSWR(
                ['GET_SERVICE', id],
                async () => await serviceApi.getService(id),
                { revalidateOnFocus: false }
            );
            return response;
        } catch (error: any) {
            toast.error("Failed to fetch service: " + error?.message || error?.response?.data);
            throw error;
        }

    }