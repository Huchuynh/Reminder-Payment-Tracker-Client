export interface Service {
    id: number;
    name: string;
    provider: string;
    icon?: string;
    created_at: string;
    updated_at: string;
    deleted_at?: string;
}

export interface ServiceRequest {
    name: string;
    provider: string;
    icon?: string;
}
