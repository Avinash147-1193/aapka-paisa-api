import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmployeesModule } from '../employees/employees.module';
import { AuthController } from './controllers/auth.controller';
import { AuthSession } from './entities/auth-session.entity';
import { OtpSession } from './entities/otp-session.entity';
import { SessionAuthGuard } from './guards/session-auth.guard';
import { OtpManager } from './managers/otp.manager';
import { AuthSessionsService } from './services/auth-sessions.service';
import { AuthService } from './services/auth.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([OtpSession, AuthSession]),
    forwardRef(() => EmployeesModule),
  ],
  controllers: [AuthController],
  providers: [AuthService, AuthSessionsService, OtpManager, SessionAuthGuard],
  exports: [AuthSessionsService, SessionAuthGuard],
})
export class AuthModule {}
