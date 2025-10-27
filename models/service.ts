export interface ServiceBase {
    name: string;
    account_id?: number;
    provider: string;
    icon?: string;
    is_base: boolean;
}

export interface Service extends ServiceBase {
    id: number;
    created_at: string;
    updated_at: string;
    deleted_at?: string;
}

export interface ServiceRequest extends ServiceBase {
}
