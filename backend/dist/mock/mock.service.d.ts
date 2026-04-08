import { PrismaService } from '../prisma/prisma.service';
export declare class MockService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    executeMock(projectId: string, endpointPath: string, method: string, pagination?: {
        page: number;
        limit?: number;
    }): Promise<any>;
    private generateDataFromSchema;
    private resolveFakerMethod;
}
