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
exports.MockController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const mock_service_1 = require("./mock.service");
let MockController = class MockController {
    mockService;
    constructor(mockService) {
        this.mockService = mockService;
    }
    async handleMock(projectId, req) {
        const endpointPath = req.params.path[0];
        if (!endpointPath) {
            throw new common_1.NotFoundException('Endpoint path not specified');
        }
        const { page = 1, limit = 10 } = req.query;
        return this.mockService.executeMock(projectId, `/${endpointPath}`, req.method, {
            page: page ? Number(page) : 1,
            limit: limit ? Number(limit) : undefined
        });
    }
};
exports.MockController = MockController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Execute a mock endpoint' }),
    (0, common_1.All)(':projectId/*'),
    __param(0, (0, common_1.Param)('projectId')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], MockController.prototype, "handleMock", null);
exports.MockController = MockController = __decorate([
    (0, swagger_1.ApiTags)('Mock Execution'),
    (0, common_1.Controller)('mock'),
    __metadata("design:paramtypes", [mock_service_1.MockService])
], MockController);
//# sourceMappingURL=mock.controller.js.map