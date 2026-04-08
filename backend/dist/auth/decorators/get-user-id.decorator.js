"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetUserId = void 0;
const common_1 = require("@nestjs/common");
exports.GetUserId = (0, common_1.createParamDecorator)((data, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    const userId = request.cookies?.userId;
    if (!userId) {
        throw new common_1.UnauthorizedException('User not authenticated via cookie');
    }
    return userId;
});
//# sourceMappingURL=get-user-id.decorator.js.map