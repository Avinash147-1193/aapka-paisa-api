import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { randomUUID } from 'crypto';
import { Repository } from 'typeorm';
import { AppConfig } from '../../../config/configuration';
import { AuthSession } from '../entities/auth-session.entity';
import { Employee } from '../../employees/entities/employee.entity';

@Injectable()
export class AuthSessionsService {
  constructor(
    private readonly configService: ConfigService<AppConfig, true>,
    @InjectRepository(AuthSession)
    private readonly repository: Repository<AuthSession>,
  ) {}

  async createSession(employee: Employee) {
    const ttlMinutes = this.configService.get('auth', {
      infer: true,
    }).sessionTtlMinutes;

    const token = randomUUID();
    const expiresAt = new Date(Date.now() + ttlMinutes * 60 * 1000);

    const session = this.repository.create({
      employeeId: employee.id,
      token,
      expiresAt,
    });

    return this.repository.save(session);
  }

  async revokeSession(token: string) {
    const session = await this.repository.findOne({ where: { token } });
    if (!session) {
      return null;
    }
    session.revokedAt = new Date();
    return this.repository.save(session);
  }

  async validateSession(token: string) {
    const session = await this.repository.findOne({ where: { token } });
    if (!session) {
      throw new UnauthorizedException('Invalid session token.');
    }
    if (session.revokedAt) {
      throw new UnauthorizedException('Session revoked.');
    }
    if (session.expiresAt.getTime() < Date.now()) {
      throw new UnauthorizedException('Session expired.');
    }
    session.lastUsedAt = new Date();
    await this.repository.save(session);
    return session;
  }
}
