export declare enum HttpMethod {
    GET = "GET",
    POST = "POST",
    PUT = "PUT",
    PATCH = "PATCH",
    DELETE = "DELETE"
}
export declare class CreateSchemaDto {
    name: string;
    type: string;
    fakerMethod: string;
}
export declare class CreateEndpointDto {
    path: string;
    method: string;
    schema: CreateSchemaDto[];
    isArray: boolean;
    quantity: number;
    projectId: string;
}
