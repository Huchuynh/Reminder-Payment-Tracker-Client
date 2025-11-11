import { BaseAdapter, NormalizeSubscriptionData } from "./BaseAdapter";

export class NetflixAdapter implements BaseAdapter {
    normalizeData(data: any): NormalizeSubscriptionData {
        return {
            subscription_id: data.id,
            customer_name: data.account.profile_name,
            start_date: data.subscription.start_time,
            end_date: data.subscription.next_billing_date,
            status: data.subscription.status.toLowerCase(),
            plan: data.subscription.plan_name,
            price: data.subscription.price.amount
        }
    }
}