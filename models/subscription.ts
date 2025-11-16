import { Account } from "./account";
import { Service } from "./service";

export enum SubscriptionStatus {
    ACTIVE = 'active',
    EXPIRING = 'expiring',
    EXPIRED = 'expired',
    CANCELED = 'canceled',
    PAID = 'paid',
}

export enum ReminderChannel {
    EMAIL = 'email',
    NOTIFICATION = 'notification',
}

export interface SubscriptionBase {
    start_date: string;
    end_date: string;
    plan: string;
    status: SubscriptionStatus;
    notes: string;
    price: number;
    reminder_frequency: number | null;
    alert_thresholds: number | null;
    reminder_channels: ReminderChannel[] | null;
}
export interface Subscription extends SubscriptionBase {
    id: number;
    account: Account;
    service: Service;
    created_at: string;
    updated_at: string;
    last_reminder_at?: string;
}

export interface SubscriptionRequest extends SubscriptionBase {
    account_id: number;
    service_id: number;
}