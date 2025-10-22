'use client';

import { subscriptionApi } from "@/api/subscription";
import { ApiPagination } from "@/models/api";
import { ServiceRequest } from "@/models/service";
import useSWR from "swr";
import qs from 'qs';
import toast from "react-hot-toast";

export function useSubscription() {
    async function createSubscription(request: ServiceRequest) {
        try {
            const response = await subscriptionApi.createSubscription(request);
            return response;
        } catch (error: any) {
            throw error;
        }
    }

    async function updateSubscription(id: number, request: ServiceRequest) {
        try {
            const response = await subscriptionApi.updateSubscription(id, request);
            return response;
        } catch (error: any) {
            throw error;
        }
    }

    function getSubscription(id: number) {
        try {
            const response = useSWR(
                ['GET_SERVICE', id],
                async () => await subscriptionApi.getSubscription(id),
                { revalidateOnFocus: false }
            );
            return response;
        } catch (error: any) {
            toast.error("Failed to fetch service: " + error?.message || error?.response?.data);
            throw error;
        }

    }

    function getSubscriptionsByAccount(query: ApiPagination) {
        try {
            const response = useSWR(
                ['GET_SUBSCRIPTIONS_BY_ACCOUNT', query],
                async () => await subscriptionApi.getSubscriptionsByAccount(qs.stringify(query)),
                { revalidateOnFocus: false }
            );
            return response;
        } catch (error: any) {
            toast.error("Failed to fetch services: " + error?.message || error?.response?.data);
            throw error;
        }
    }


    return {
        createSubscription,
        updateSubscription,
        getSubscription,
        getSubscriptionsByAccount
    };
}