'use client';

import { serviceApi } from "@/api/service";
import { ApiPagination } from "@/models/api";
import { ServiceRequest } from "@/models/service";
import useSWR from "swr";
import qs from 'qs';

export function useService() {
    async function createService(request: ServiceRequest) {
        const response = await serviceApi.createService(request);
        return response;
    }

    async function updateService(id: number, request: ServiceRequest) {
        const response = await serviceApi.updateService(id, request);
        return response;
    }

    async function deleteService(id: number) {
        const response = await serviceApi.deleteService(id);
        return response;
    }

    function getService(id: number) {
        const response = useSWR(
            ['GET_SERVICE', id],
            async () => await serviceApi.getService(id),
            { revalidateOnFocus: false }
        );
        return response;
    }

    function getAllServices(query: ApiPagination) {
        const response = useSWR(
            ['GET_ALL_SERVICES', query],
            async () => await serviceApi.getAllServices(qs.stringify(query)),
            { revalidateOnFocus: false }
        );
        return response;
    }


    return {
        createService,
        updateService,
        getService,
        getAllServices,
        deleteService,
    };
}