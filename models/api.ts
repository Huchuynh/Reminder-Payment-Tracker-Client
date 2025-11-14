import { SubscriptionStatus } from "./subscription";

export interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;     // chỉ có khi success = true
    errors?: any; // chỉ có khi success = false
}

export interface ApiPagination {
    search?: string;
    page: number;
    limit: number;
    sort_by?: string;
    sort_order?: string;
}

export interface SubscriptionsApiPagination extends ApiPagination {
    account_id?: number;
    start_date?: string;
    end_date?: string;
    status: SubscriptionStatus;
}

export interface AccountApiPagination extends ApiPagination {
    is_active: number;
    inactive_days?: number;
}