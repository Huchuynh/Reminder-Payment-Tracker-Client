import { subscriptionApi } from "@/api/subscription";

export async function markAsPaidSubscription(id: number) {
    try {
        const response = await subscriptionApi.markAsPaidSubscription(id);
        return response;
    } catch (error: any) {
        throw error;
    }
}