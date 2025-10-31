import { BaseAdapter, NormalizeSubscriptionData } from "./BaseAdapter";

export class YoutubeAdapter implements BaseAdapter {
    normalizeData(data: any): NormalizeSubscriptionData {
        console.log(data);

        return {
            customer_id: data.customer_id,
            customer_name: data.account.name,
            start_date: data.start_time,
            end_date: data.expiry_time,
            status: data.status.toLowerCase(),
            plan: data.product.plan,
        }
    }
}