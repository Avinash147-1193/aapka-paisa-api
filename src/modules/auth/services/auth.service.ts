import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AppConfig } from '../../../config/configuration';
import { OtpPurpose, OtpStatus } from '../../../common/enums';
import { EmployeesService } from '../../employees/services/employees.service';
import { toEmployeeResponse } from '../../employees/mappers/employee.mapper';
import { AuthResponseDto } from '../dto/auth-response.dto';
import { RequestOtpDto } from '../dto/request-otp.dto';
import { VerifyOtpDto } from '../dto/verify-otp.dto';
import { OtpSession } from '../entities/otp-session.entity';
import { OtpManager } from '../managers/otp.manager';
import { AuthSessionsService } from './auth-sessions.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly configService: ConfigService<AppConfig, true>,
    private readonly otpManager: OtpManager,
    private readonly employeesService: EmployeesService,
    private readonly authSessionsService: AuthSessionsService,
    @InjectRepository(OtpSession)
    private readonly otpRepository: Repository<OtpSession>,
  ) {}

  async requestOtp(dto: RequestOtpDto) {
    const { code, codeHash } = this.otpManager.generateCode();
    const otpTtl = this.configService.get('auth', {
      infer: true,
    }).otpTtlMinutes;

    const session = this.otpRepository.create({
      target: dto.target,
      channel: dto.channel,
      purpose: dto.purpose,
      codeHash,
      expiresAt: new Date(Date.now() + otpTtl * 60 * 1000),
      status: OtpStatus.Pending,
    });

    const savedSession = await this.otpRepository.save(session);
    await this.otpManager.sendOtp(dto.target, dto.channel, code);

    return { sessionId: savedSession.id, expiresAt: savedSession.expiresAt };
  }

  async verifyOtp(dto: VerifyOtpDto): Promise<AuthResponseDto> {
    const session = await this.otpRepository.findOne({
      where: { id: dto.sessionId },
    });
    if (!session) {
      throw new NotFoundException('OTP session not found.');
    }
    if (session.status !== OtpStatus.Pending) {
      throw new BadRequestException('OTP session already used.');
    }
    if (session.expiresAt.getTime() < Date.now()) {
      session.status = OtpStatus.Expired;
      await this.otpRepository.save(session);
      throw new BadRequestException('OTP session expired.');
    }
    if (session.attempts >= 5) {
      throw new BadRequestException('OTP attempts exceeded.');
    }

    const isValid = this.otpManager.verifyCode(dto.code, session.codeHash);
    session.attempts += 1;

    if (!isValid) {
      await this.otpRepository.save(session);
      throw new BadRequestException('Invalid OTP code.');
    }

    session.status = OtpStatus.Verified;
    session.verifiedAt = new Date();
    await this.otpRepository.save(session);

    if (session.purpose !== OtpPurpose.Login) {
      return { requiresOnboarding: false, sessionToken: null, employee: null };
    }

    const target = session.target;
    const employee = target.includes('@')
      ? await this.employeesService.findByEmail(target)
      : await this.employeesService.findByPhone(target);

    if (!employee) {
      return { requiresOnboarding: true, sessionToken: null, employee: null };
    }

    const authSession = await this.authSessionsService.createSession(employee);
    return {
      requiresOnboarding: false,
      sessionToken: authSession.token,
      employee: toEmployeeResponse(employee),
    };
  }

  async logout(token: string) {
    await this.authSessionsService.revokeSession(token);
    return { success: true };
  }
}
