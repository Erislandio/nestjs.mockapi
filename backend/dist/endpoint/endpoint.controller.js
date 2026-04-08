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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EndpointController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const endpoint_service_1 = require("./endpoint.service");
const create_endpoint_dto_1 = require("./dto/create-endpoint.dto");
const update_endpoint_dto_1 = require("./dto/update-endpoint.dto");
const get_user_id_decorator_1 = require("../auth/decorators/get-user-id.decorator");
let EndpointController = class EndpointController {
    endpointService;
    constructor(endpointService) {
        this.endpointService = endpointService;
    }
    create(userId, dto) {
        return this.endpointService.create(userId, dto);
    }
    findAll(userId, projectId) {
        return this.endpointService.findAll(userId, projectId);
    }
    findOne(userId, id) {
        return this.endpointService.findOne(userId, id);
    }
    update(userId, id, dto) {
        return this.endpointService.update(userId, id, dto);
    }
    remove(userId, id) {
        return this.endpointService.remove(userId, id);
    }
};
exports.EndpointController = EndpointController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Create a new endpoint' }),
    (0, common_1.Post)(),
    __param(0, (0, get_user_id_decorator_1.GetUserId)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_endpoint_dto_1.CreateEndpointDto]),
    __metadata("design:returntype", void 0)
], EndpointController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'List all endpoints for a project' }),
    (0, swagger_1.ApiQuery)({ name: 'projectId', required: true }),
    (0, common_1.Get)(),
    __param(0, (0, get_user_id_decorator_1.GetUserId)()),
    __param(1, (0, common_1.Query)('projectId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], EndpointController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Get endpoint by ID' }),
    (0, common_1.Get)(':id'),
    __param(0, (0, get_user_id_decorator_1.GetUserId)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], EndpointController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Update endpoint' }),
    (0, common_1.Patch)(':id'),
    __param(0, (0, get_user_id_decorator_1.GetUserId)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, update_endpoint_dto_1.UpdateEndpointDto]),
    __metadata("design:returntype", void 0)
], EndpointController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Delete endpoint' }),
    (0, common_1.Delete)(':id'),
    __param(0, (0, get_user_id_decorator_1.GetUserId)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], EndpointController.prototype, "remove", null);
exports.EndpointController = EndpointController = __decorate([
    (0, swagger_1.ApiTags)('Endpoints'),
    (0, swagger_1.ApiCookieAuth)('userId'),
    (0, common_1.Controller)('endpoints'),
    __metadata("design:paramtypes", [endpoint_service_1.EndpointService])
], EndpointController);
//# sourceMappingURL=endpoint.controller.js.map