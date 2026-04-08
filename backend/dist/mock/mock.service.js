"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockService = void 0;
const faker_1 = require("@faker-js/faker");
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let MockService = class MockService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async executeMock(projectId, endpointPath, method, pagination) {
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
            throw new common_1.NotFoundException(`Mock endpoint ${method} ${normalizedPath} not found for project ${projectId}`);
        }
        try {
            const schema = endpoint.schemas;
            if (!Array.isArray(schema)) {
                throw new common_1.BadRequestException('Invalid schema format. Expected an array.');
            }
            if (endpoint.isArray) {
                const limit = pagination?.limit || endpoint.quantity || 10;
                const page = pagination?.page || 1;
                const total = 100;
                const lastPage = Math.ceil(total / limit);
                const data = Array.from({ length: limit }).map(() => this.generateDataFromSchema(schema));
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
            return this.generateDataFromSchema(schema);
        }
        catch (e) {
            if (e instanceof common_1.BadRequestException)
                throw e;
            throw new common_1.BadRequestException('Failed to parse endpoint schema: ' + e.message);
        }
    }
    generateDataFromSchema(schema) {
        const mockData = {};
        for (const field of schema) {
            const { name, type, fakerMethod } = field;
            if (type === 'Object ID') {
                mockData[name] = faker_1.faker.string.uuid();
            }
            else if (type === 'Faker.js' && fakerMethod) {
                mockData[name] = this.resolveFakerMethod(fakerMethod);
            }
            else {
                mockData[name] = null;
            }
        }
        return mockData;
    }
    resolveFakerMethod(fakerMethod) {
        try {
            let [module, method] = fakerMethod.split('.');
            if (module === 'name') {
                module = 'person';
                if (method === 'findName')
                    method = 'fullName';
            }
            const targetModule = faker_1.faker[module];
            if (targetModule && typeof targetModule[method] === 'function') {
                return targetModule[method]();
            }
            return `[Unknown faker method: ${fakerMethod}]`;
        }
        catch (e) {
            return `[Error resolving faker method: ${fakerMethod}]`;
        }
    }
};
exports.MockService = MockService;
exports.MockService = MockService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MockService);
//# sourceMappingURL=mock.service.js.map