export interface Account {
    id: number;
    full_name: string;
    email: string;
    phone?: string;
    avatar?: string;
    role: string;
    is_active: boolean;
    last_active_at: string;
    created_at: string;
    updated_at: string;
}