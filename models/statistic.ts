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


export interface RevenueStatisticRequest {
    type: string;
    start_date: string;
    end_date: string;
    service_ids: number[];
}