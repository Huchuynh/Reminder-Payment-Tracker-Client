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
    sort_order?: 'asc' | 'desc';
}