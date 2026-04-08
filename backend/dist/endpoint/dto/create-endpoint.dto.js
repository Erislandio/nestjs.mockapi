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
exports.CreateEndpointDto = exports.CreateSchemaDto = exports.HttpMethod = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
var HttpMethod;
(function (HttpMethod) {
    HttpMethod["GET"] = "GET";
    HttpMethod["POST"] = "POST";
    HttpMethod["PUT"] = "PUT";
    HttpMethod["PATCH"] = "PATCH";
    HttpMethod["DELETE"] = "DELETE";
})(HttpMethod || (exports.HttpMethod = HttpMethod = {}));
class CreateSchemaDto {
    name;
    type;
    fakerMethod;
}
exports.CreateSchemaDto = CreateSchemaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'name' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateSchemaDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'type' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateSchemaDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'fakerMethod' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateSchemaDto.prototype, "fakerMethod", void 0);
class CreateEndpointDto {
    path;
    method;
    schema;
    isArray;
    quantity;
    projectId;
}
exports.CreateEndpointDto = CreateEndpointDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '/users' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateEndpointDto.prototype, "path", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: HttpMethod, example: HttpMethod.GET }),
    (0, class_validator_1.IsEnum)(HttpMethod),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateEndpointDto.prototype, "method", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [CreateSchemaDto] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Array)
], CreateEndpointDto.prototype, "schema", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Boolean)
], CreateEndpointDto.prototype, "isArray", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 10 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], CreateEndpointDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'projectId-uuid' }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateEndpointDto.prototype, "projectId", void 0);
//# sourceMappingURL=create-endpoint.dto.js.map