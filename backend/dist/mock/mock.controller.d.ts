import type { Request } from 'express';
import { MockService } from './mock.service';
export declare class MockController {
    private readonly mockService;
    constructor(mockService: MockService);
    handleMock(projectId: string, req: Request): Promise<any>;
}
