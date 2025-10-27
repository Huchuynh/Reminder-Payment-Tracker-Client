import { subscriptionApi } from "@/api/subscription";
import { SubscriptionRequest } from "@/models/subscription";

export async function createSubscription(request: SubscriptionRequest) {
    try {
        const response = await subscriptionApi.createSubscription(request);
        return response;
    } catch (error: any) {
        throw error;
    }
}