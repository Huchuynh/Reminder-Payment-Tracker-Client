export const enum SubscriptionHistoryAction {
    RENEWED = 'renewed',
    CANCELED = 'canceled',
    EXPIRED = 'expired',
}

export interface SubscriptionHistory {
    id: number;
    subscription_id: number;
    action: SubscriptionHistoryAction;
    created_at: string;
    updated_at: string;
}