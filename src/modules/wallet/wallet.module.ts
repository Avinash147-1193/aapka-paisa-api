import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { Withdrawal } from '../withdrawals/entities/withdrawal.entity';
import { WalletController } from './controllers/wallet.controller';
import { EarningEntry } from './entities/earning-entry.entity';
import { WalletService } from './services/wallet.service';

@Module({
  imports: [TypeOrmModule.forFeature([EarningEntry, Withdrawal]), AuthModule],
  controllers: [WalletController],
  providers: [WalletService],
  exports: [WalletService],
})
export class WalletModule {}
