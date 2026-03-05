import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { RequestWithEmployee } from '../types/request-with-employee';

export const CurrentEmployee = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<RequestWithEmployee>();
    return request.employee ?? null;
  },
);
