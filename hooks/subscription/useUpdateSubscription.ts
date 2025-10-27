import { subscriptionApi } from "@/api/subscription";
import { SubscriptionRequest } from "@/models/subscription";

export async function updateSubscription(id: number, request: SubscriptionRequest) {
    try {
        const response = await subscriptionApi.updateSubscription(id, request);
        return response;
    } catch (error: any) {
        throw error;
    }
}   