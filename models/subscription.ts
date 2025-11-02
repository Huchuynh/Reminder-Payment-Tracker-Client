import { Service } from "./service";

export enum SubscriptionStatus {
    ACTIVE = 'active',
    EXPIRING = 'expiring',
    EXPIRED = 'expired',
    CANCELED = 'canceled',
    OVERDUE = 'overdue',
}

export enum ReminderChannel {
    EMAIL = 'email',
    IN_APP = 'in_app',
    PUSH = 'push',
}

export interface SubscriptionBase {
    account_id: number;
    start_date: string;
    end_date: string;
    plan: string;
    status: SubscriptionStatus;
    notes?: string;
    reminder_frequency?: number;
    alert_thresholds?: number[];
    reminder_channels?: ReminderChannel[];
}
export interface Subscription extends SubscriptionBase {
    id: number;
    service: Service;
    created_at: string;
    updated_at: string;
    last_reminder_at?: string;
}

export interface SubscriptionRequest extends SubscriptionBase {
    service_id: number;
}