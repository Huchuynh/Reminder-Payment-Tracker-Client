import { subscriptionApi } from "@/api/subscription";

export async function unsubscribe(id: number) {
    try {
        const response = await subscriptionApi.unsubscribe(id);
        return response;
    } catch (error: any) {
        throw error;
    }
}