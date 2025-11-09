import { Account } from "./account";

export interface Notification {
    id: string,
    notifiable: Partial<Account>,
    notification_data: {
        subscription_id: number,
        service_name: string,
        service_icon: string,
        message: string,
        end_date: string,
    },
    read_at: string | null,
    created_at: string,
    sent_at: string,
}

export interface sendMessageToEmailsRequest {
    recipients: string[];
    message: string;
}