import { faker } from '@faker-js/faker';
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

interface Schema {
  name: string;
  type: string;
  fakerMethod: string;
  endpointId: string;
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable()
export class MockService {
  constructor(private readonly prisma: PrismaService) {}

  async executeMock(
    projectId: string, 
    endpointPath: string, 
    method: string, 
    pagination?: { page: number, limit?: number }
  ) {
    // Normalize path (ensure it starts with /)
    const normalizedPath = endpointPath.startsWith('/') ? endpointPath : `/${endpointPath}`;

    const endpoint = await this.prisma.endpoint.findFirst({
      where: {
        projectId,
        path: normalizedPath,
        method: method.toUpperCase(),
      },
      include: {
        schemas: true,
      },
    });

    if (!endpoint) {
      throw new NotFoundException(`Mock endpoint ${method} ${normalizedPath} not found for project ${projectId}`);
    }

    try {
      const schema = endpoint.schemas;
      if (!Array.isArray(schema)) {
        throw new BadRequestException('Invalid schema format. Expected an array.');
      }

      if (endpoint.isArray) {
        const limit = pagination?.limit || endpoint.quantity || 10;
        const page = pagination?.page || 1;
        const total = 100; // Simulating a total of 100 items
        const lastPage = Math.ceil(total / limit);

        const data = Array.from({ length: limit }).map(() => 
          this.generateDataFromSchema(schema as unknown as Schema[])
        );

        if (pagination?.limit || pagination?.page) {
          return {
            data,
            meta: {
              total,
              page,
              limit,
              lastPage,
            }
          };
        }

        return data;
      }

      return this.generateDataFromSchema(schema as unknown as Schema[]);
    } catch (e) {
      if (e instanceof BadRequestException) throw e;
      throw new BadRequestException('Failed to parse endpoint schema: ' + e.message);
    }
  }

  private generateDataFromSchema(schema: Schema[]) {
    const mockData: any = {};

    for (const field of schema) {
      const { name, type, fakerMethod } = field;

      if (type === 'Object ID') {
        mockData[name] = faker.string.uuid();
      } else if (type === 'Faker.js' && fakerMethod) {
        mockData[name] = this.resolveFakerMethod(fakerMethod);
      } else {
        mockData[name] = null;
      }
    }

    return mockData;
  }

  private resolveFakerMethod(fakerMethod: string) {
    try {
      let [module, method] = fakerMethod.split('.');
      
      // Remap legacy modules and methods to @faker-js/faker v8+
      if (module === 'name') {
        module = 'person';
        if (method === 'findName') method = 'fullName';
      }

      const targetModule = (faker as any)[module];

      if (targetModule && typeof targetModule[method] === 'function') {
        return targetModule[method]();
      }

      return `[Unknown faker method: ${fakerMethod}]`;
    } catch (e) {
      return `[Error resolving faker method: ${fakerMethod}]`;
    }
  }
}
