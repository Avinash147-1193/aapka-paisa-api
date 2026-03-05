import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { KycController } from './controllers/kyc.controller';
import { KycProfile } from './entities/kyc-profile.entity';
import { KycManager } from './managers/kyc.manager';
import { KycService } from './services/kyc.service';

@Module({
  imports: [TypeOrmModule.forFeature([KycProfile]), AuthModule],
  controllers: [KycController],
  providers: [KycService, KycManager],
  exports: [KycService],
})
export class KycModule {}
