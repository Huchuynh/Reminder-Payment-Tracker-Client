'use client';

import { serviceApi } from "@/api/service";
import { ApiPagination } from "@/models/api";
import { ServiceRequest } from "@/models/service";
import useSWR from "swr";
import qs from 'qs';
import toast from "react-hot-toast";

export function useService() {
    async function createService(request: ServiceRequest) {
        try {
            const response = await serviceApi.createService(request);
            return response;
        } catch (error: any) {
            throw error;
        }
    }

    async function updateService(id: number, request: ServiceRequest) {
        try {
            const response = await serviceApi.updateService(id, request);
            return response;
        } catch (error: any) {
            throw error;
        }
    }

    async function deleteService(id: number) {
        try {
            const response = await serviceApi.deleteService(id);
            return response.message;
        } catch (error: any) {
            throw error;
        }
    }

    function getService(id: number) {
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

    function getAllServices(query: ApiPagination) {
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


    return {
        createService,
        updateService,
        getService,
        getAllServices,
        deleteService,
    };
}