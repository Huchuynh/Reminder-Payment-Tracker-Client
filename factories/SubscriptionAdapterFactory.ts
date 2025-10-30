import { BaseAdapter } from "@/adapters/subscription/BaseAdapter";
import { NetflixAdapter } from "@/adapters/subscription/NetflixAdapter";
import { YoutubeAdapter } from "@/adapters/subscription/YoutubeAdapter";
import { ServiceProviderTypeId } from "@/constants";

export class SubscriptionAdapterFactory {
    static createAdapter(service_id: number): BaseAdapter {
        switch (service_id) {
            case ServiceProviderTypeId.NETFLIX:
                return new NetflixAdapter();
            case ServiceProviderTypeId.YOUTUBE:
                return new YoutubeAdapter();
            default:
                throw new Error(`No adapter found for service id: ${service_id}`);
        }
    }
}