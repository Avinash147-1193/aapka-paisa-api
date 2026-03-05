import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { RequestWithEmployee } from '../../../common/types/request-with-employee';
import { AuthSessionsService } from '../services/auth-sessions.service';

@Injectable()
export class SessionAuthGuard implements CanActivate {
  constructor(private readonly authSessionsService: AuthSessionsService) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<RequestWithEmployee>();
    const token = request.headers['x-session-token'];

    if (!token || typeof token !== 'string') {
      throw new UnauthorizedException('Missing session token.');
    }

    const session = await this.authSessionsService.validateSession(token);
    request.employee = session.employee;
    return true;
  }
}
