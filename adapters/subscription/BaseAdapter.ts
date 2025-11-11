import { SubscriptionStatus } from "@/models/subscription";

export interface NormalizeSubscriptionData {
    subscription_id: string;
    customer_name: string;
    start_date: string;
    end_date: string;
    status: SubscriptionStatus;
    plan: string;
    price: number;
}

export interface BaseAdapter {
    normalizeData(data: any): any;
}