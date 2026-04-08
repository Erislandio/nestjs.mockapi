import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiTags, ApiCookieAuth, ApiQuery } from '@nestjs/swagger';
import { EndpointService } from './endpoint.service';
import { CreateEndpointDto } from './dto/create-endpoint.dto';
import { UpdateEndpointDto } from './dto/update-endpoint.dto';
import { GetUserId } from '../auth/decorators/get-user-id.decorator';

@ApiTags('Endpoints')
@ApiCookieAuth('userId')
@Controller('endpoints')
export class EndpointController {
  constructor(private readonly endpointService: EndpointService) {}

  @ApiOperation({ summary: 'Create a new endpoint' })
  @Post()
  create(@GetUserId() userId: string, @Body() dto: CreateEndpointDto) {
    return this.endpointService.create(userId, dto);
  }

  @ApiOperation({ summary: 'List all endpoints for a project' })
  @ApiQuery({ name: 'projectId', required: true })
  @Get()
  findAll(@GetUserId() userId: string, @Query('projectId') projectId: string) {
    return this.endpointService.findAll(userId, projectId);
  }

  @ApiOperation({ summary: 'Get endpoint by ID' })
  @Get(':id')
  findOne(@GetUserId() userId: string, @Param('id') id: string) {
    return this.endpointService.findOne(userId, id);
  }

  @ApiOperation({ summary: 'Update endpoint' })
  @Patch(':id')
  update(
    @GetUserId() userId: string,
    @Param('id') id: string,
    @Body() dto: UpdateEndpointDto,
  ) {
    return this.endpointService.update(userId, id, dto);
  }

  @ApiOperation({ summary: 'Delete endpoint' })
  @Delete(':id')
  remove(@GetUserId() userId: string, @Param('id') id: string) {
    return this.endpointService.remove(userId, id);
  }
}
