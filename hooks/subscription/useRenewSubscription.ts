import { subscriptionApi } from "@/api/subscription";

export async function renewSubscription(id: number, renewalDate: string) {
    try {
        const response = await subscriptionApi.renewSubscription(id, renewalDate);
        return response;
    } catch (error: any) {
        throw error;
    }
}