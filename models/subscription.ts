import { Service } from "./service";

export enum SubscriptionStatus {
    ACTIVE = 'active',
    EXPIRING = 'expiring',
    EXPIRED = 'expired',
    CANCELED = 'canceled',
}

export interface Subscription {
    id: number;
    account_id: number;
    service: Service;
    start_date: string;
    end_date: string;
    plan: string;
    status: SubscriptionStatus;
    notes?: string;
    created_at: string;
    updated_at: string;
}