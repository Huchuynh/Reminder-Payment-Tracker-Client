export interface ServiceApi {
    id: number,
    service_id: number,
    base_url: string,
    method: HTTP_METHODS,
    token?: string,
    created_at: string,
    updated_at: string
}
