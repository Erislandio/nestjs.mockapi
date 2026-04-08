import { createParamDecorator, ExecutionContext, UnauthorizedException } from '@nestjs/common';

export const GetUserId = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const userId = request.cookies?.userId;
    
    if (!userId) {
      throw new UnauthorizedException('User not authenticated via cookie');
    }
    
    return userId;
  },
);
