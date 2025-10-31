import { SubscriptionStatus } from "@/models/subscription";

export interface NormalizeSubscriptionData {
    customer_id: string;
    customer_name: string;
    start_date: string;
    end_date: string;
    status: SubscriptionStatus;
    plan: string;
}

export interface BaseAdapter {
    normalizeData(data: any): any;
}