enum ServiceApiMethod {
    GET = "GET",
    POST = "POST",
    PUT = "PUT",
    DELETE = "DELETE"
}

export interface ServiceApi {
    id: number,
    service_id: number,
    base_url: string,
    method: ServiceApiMethod,
    token?: string,
    created_at: string,
    updated_at: string
}
