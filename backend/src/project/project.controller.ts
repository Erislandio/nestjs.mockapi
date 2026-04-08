import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiOperation, ApiTags, ApiCookieAuth } from '@nestjs/swagger';
import { ProjectService } from './project.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { GetUserId } from '../auth/decorators/get-user-id.decorator';

@ApiTags('Projects')
@ApiCookieAuth('userId')
@Controller('projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  @ApiOperation({ summary: 'Create a new project' })
  @Post()
  create(@GetUserId() userId: string, @Body() dto: CreateProjectDto) {
    return this.projectService.create(userId, dto);
  }

  @ApiOperation({ summary: 'List all user projects' })
  @Get()
  findAll(@GetUserId() userId: string) {
    return this.projectService.findAll(userId);
  }

  @ApiOperation({ summary: 'Get project by ID' })
  @Get(':id')
  findOne(@GetUserId() userId: string, @Param('id') id: string) {
    return this.projectService.findOne(userId, id);
  }

  @ApiOperation({ summary: 'Update project' })
  @Patch(':id')
  update(
    @GetUserId() userId: string,
    @Param('id') id: string,
    @Body() dto: UpdateProjectDto,
  ) {
    return this.projectService.update(userId, id, dto);
  }

  @ApiOperation({ summary: 'Delete project' })
  @Delete(':id')
  remove(@GetUserId() userId: string, @Param('id') id: string) {
    return this.projectService.remove(userId, id);
  }
}
