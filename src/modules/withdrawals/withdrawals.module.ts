import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { BankAccount } from '../bank-accounts/entities/bank-account.entity';
import { WalletModule } from '../wallet/wallet.module';
import { Transaction } from './entities/transaction.entity';
import { Withdrawal } from './entities/withdrawal.entity';
import { WithdrawalsController } from './controllers/withdrawals.controller';
import { PayoutManager } from './managers/payout.manager';
import { WithdrawalsService } from './services/withdrawals.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Withdrawal, Transaction, BankAccount]),
    WalletModule,
    AuthModule,
  ],
  controllers: [WithdrawalsController],
  providers: [WithdrawalsService, PayoutManager],
  exports: [WithdrawalsService],
})
export class WithdrawalsModule {}
