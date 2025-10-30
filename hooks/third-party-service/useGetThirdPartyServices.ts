import { thirdPartyServiceApi } from "@/api/third-party-service";
import { Service } from "@/models/service";
import { ServiceApi } from "@/models/service-api";
import toast from "react-hot-toast";
import useSWR from "swr";

export function getThirdPartyServices(selectedService: Service, customer_id: string, enable: boolean = true) {

    try {
        const response = useSWR(
            enable ? ['GET_THIRD_PARTY_SERVICE', customer_id] : null,
            async () => await thirdPartyServiceApi.getThirdPartyServices(selectedService, customer_id),
            { revalidateOnFocus: false }
        );
        return response;
    } catch (error: any) {
        toast.error("Failed to fetch third party services: " + error?.message || error?.response?.data);
        throw error;
    }

}