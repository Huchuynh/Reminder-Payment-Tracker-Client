export interface RenewCancelStatistic {
    service_group: string;
    renewed: number;
    canceled: number;
    renewal_rate: number;
    canceled_rate: number;
}

export interface RenewCancelStatisticRequest {
    from: string;
    to: string;
    service_id: number;
}

export enum RevenueFilter {
    THIS_MONTH = "this_month",
    LAST_MONTH = "last_month",
}

export interface RevenueStatisticRequest {
    filter: RevenueFilter | null;
    from: string | null;
    to: string | null;
    service_id: number;
}