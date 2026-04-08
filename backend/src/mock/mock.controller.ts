import { All, Controller, NotFoundException, Param, Req } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { MockService } from './mock.service';

@ApiTags('Mock Execution')
@Controller('mock')
export class MockController {
  constructor(private readonly mockService: MockService) {}

  @ApiOperation({ summary: 'Execute a mock endpoint' })
  @All(':projectId/*')
  async handleMock(
    @Param('projectId') projectId: string,
    @Req() req: Request,
  ) {
    const endpointPath = req.params.path[0];
    
    if (!endpointPath) {
      throw new NotFoundException('Endpoint path not specified');
    }

    const { page = 1, limit = 10 } = req.query;

    return this.mockService.executeMock(
      projectId, 
      `/${endpointPath}`, 
      req.method,
      {
        page: page ? Number(page) : 1,
        limit: limit ? Number(limit) : undefined
      }
    );
  }
}
