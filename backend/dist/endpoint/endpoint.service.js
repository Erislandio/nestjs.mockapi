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
exports.EndpointService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let EndpointService = class EndpointService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async verifyProjectOwnership(userId, projectId) {
        const project = await this.prisma.project.findFirst({
            where: { id: projectId, userId },
        });
        if (!project) {
            throw new common_1.ForbiddenException('You do not have access to this project');
        }
        return project;
    }
    async create(userId, dto) {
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
    async findAll(userId, projectId) {
        await this.verifyProjectOwnership(userId, projectId);
        return this.prisma.endpoint.findMany({
            where: { projectId },
            include: { schemas: true },
        });
    }
    async findOne(userId, id) {
        const endpoint = await this.prisma.endpoint.findUnique({
            where: { id },
            include: { project: true, schemas: true },
        });
        if (!endpoint || endpoint.project.userId !== userId) {
            throw new common_1.NotFoundException('Endpoint not found');
        }
        return endpoint;
    }
    async update(userId, id, dto) {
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
    async remove(userId, id) {
        await this.findOne(userId, id);
        await this.prisma.schema.deleteMany({
            where: { endpointId: id },
        });
        return this.prisma.endpoint.delete({
            where: { id },
        });
    }
};
exports.EndpointService = EndpointService;
exports.EndpointService = EndpointService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], EndpointService);
//# sourceMappingURL=endpoint.service.js.map