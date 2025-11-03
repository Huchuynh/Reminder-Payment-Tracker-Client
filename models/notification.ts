export interface Notification {
    id: string,
    notifiable_id: number,
    notification_data: {
        subscription_id: number,
        service_name: string,
        service_icon: string,
        message: string,
        end_date: string,
    },
    read_at: string | null,
    created_at: string,
}