import { EndpointService } from './endpoint.service';
import { CreateEndpointDto } from './dto/create-endpoint.dto';
import { UpdateEndpointDto } from './dto/update-endpoint.dto';
export declare class EndpointController {
    private readonly endpointService;
    constructor(endpointService: EndpointService);
    create(userId: string, dto: CreateEndpointDto): Promise<{
        schemas: {
            type: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            fakerMethod: string;
            endpointId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        path: string;
        method: string;
        isArray: boolean;
        quantity: number;
        projectId: string;
    }>;
    findAll(userId: string, projectId: string): Promise<({
        schemas: {
            type: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            fakerMethod: string;
            endpointId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        path: string;
        method: string;
        isArray: boolean;
        quantity: number;
        projectId: string;
    })[]>;
    findOne(userId: string, id: string): Promise<{
        project: {
            description: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            userId: string;
            prefix: string;
        };
        schemas: {
            type: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            fakerMethod: string;
            endpointId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        path: string;
        method: string;
        isArray: boolean;
        quantity: number;
        projectId: string;
    }>;
    update(userId: string, id: string, dto: UpdateEndpointDto): Promise<{
        schemas: {
            type: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            fakerMethod: string;
            endpointId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        path: string;
        method: string;
        isArray: boolean;
        quantity: number;
        projectId: string;
    }>;
    remove(userId: string, id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        path: string;
        method: string;
        isArray: boolean;
        quantity: number;
        projectId: string;
    }>;
}
