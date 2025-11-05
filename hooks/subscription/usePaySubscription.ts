import { subscriptionApi } from "@/api/subscription";

export async function paySubscription(id: number) {
    try {
        const response = await subscriptionApi.paySubscription(id);
        return response;
    } catch (error: any) {
        throw error;
    }
}