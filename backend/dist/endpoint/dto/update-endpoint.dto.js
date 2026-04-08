"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateEndpointDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_endpoint_dto_1 = require("./create-endpoint.dto");
class UpdateEndpointDto extends (0, swagger_1.PartialType)((0, swagger_1.OmitType)(create_endpoint_dto_1.CreateEndpointDto, ['projectId'])) {
}
exports.UpdateEndpointDto = UpdateEndpointDto;
//# sourceMappingURL=update-endpoint.dto.js.map