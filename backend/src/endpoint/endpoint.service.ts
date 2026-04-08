import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEndpointDto } from './dto/create-endpoint.dto';
import { UpdateEndpointDto } from './dto/update-endpoint.dto';

@Injectable()
export class EndpointService {
  constructor(private readonly prisma: PrismaService) {}

  private async verifyProjectOwnership(userId: string, projectId: string) {
    const project = await this.prisma.project.findFirst({
      where: { id: projectId, userId },
    });
    if (!project) {
      throw new ForbiddenException('You do not have access to this project');
    }
    return project;
  }

  async create(userId: string, dto: CreateEndpointDto) {
    await this.verifyProjectOwnership(userId, dto.projectId);
    const { schema, ...data } = dto;
    return this.prisma.endpoint.create({
      data: {
        ...data,
        schemas: {
          create: schema,
        },
      },
      include: { schemas: true },
    });
  }

  async findAll(userId: string, projectId: string) {
    await this.verifyProjectOwnership(userId, projectId);
    return this.prisma.endpoint.findMany({
      where: { projectId },
      include: { schemas: true },
    });
  }

  async findOne(userId: string, id: string) {
    const endpoint = await this.prisma.endpoint.findUnique({
      where: { id },
      include: { project: true, schemas: true },
    });

    if (!endpoint || endpoint.project.userId !== userId) {
      throw new NotFoundException('Endpoint not found');
    }

    return endpoint;
  }

  async update(userId: string, id: string, dto: UpdateEndpointDto) {
    await this.findOne(userId, id);
    const { schema, ...data } = dto;

    return this.prisma.endpoint.update({
      where: { id },
      data: {
        ...data,
        schemas: schema ? {
          deleteMany: {},
          create: schema,
        } : undefined,
      },
      include: { schemas: true },
    });
  }

  async remove(userId: string, id: string) {
    await this.findOne(userId, id);
    await this.prisma.schema.deleteMany({
      where: { endpointId: id },
    });
    return this.prisma.endpoint.delete({
      where: { id },
    });
  }
}
