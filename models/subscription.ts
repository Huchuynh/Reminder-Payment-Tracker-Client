import { Service } from "./service";

export enum SubscriptionStatus {
    ACTIVE = 'active',
    EXPIRING = 'expiring',
    EXPIRED = 'expired',
    CANCELED = 'canceled',
}

export interface SubscriptionBase {
    account_id: number;
    start_date: string;
    end_date: string;
    plan: string;
    status: SubscriptionStatus;
    notes?: string;
}
export interface Subscription extends SubscriptionBase {
    id: number;
    service: Service;
    created_at: string;
    updated_at: string;
}

export interface SubscriptionRequest extends SubscriptionBase {
    service_id: number;
}