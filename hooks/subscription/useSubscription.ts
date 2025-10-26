'use client';

import { prefix, subscriptionApi } from "@/api/subscription";
import { SubscriptionsApiPagination } from "@/models/api";
import { SubscriptionRequest } from "@/models/subscription";
import useSWR from "swr";
import qs from 'qs';
import toast from "react-hot-toast";
import useSWRInfinite from "swr/infinite";

export function useSubscription() {
    async function createSubscription(request: SubscriptionRequest) {
        try {
            const response = await subscriptionApi.createSubscription(request);
            return response;
        } catch (error: any) {
            throw error;
        }
    }

    async function updateSubscription(id: number, request: SubscriptionRequest) {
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
                ['GET_SUBSCRIPTION', id],
                async () => await subscriptionApi.getSubscription(id),
                { revalidateOnFocus: false }
            );
            return response;
        } catch (error: any) {
            toast.error("Failed to fetch subscription: " + error?.message || error?.response?.data);
            throw error;
        }

    }

    return {
        createSubscription,
        updateSubscription,
        getSubscription,
    };
}