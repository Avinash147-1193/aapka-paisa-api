import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { BankAccountsController } from './controllers/bank-accounts.controller';
import { BankAccount } from './entities/bank-account.entity';
import { BankAccountsService } from './services/bank-accounts.service';

@Module({
  imports: [TypeOrmModule.forFeature([BankAccount]), AuthModule],
  controllers: [BankAccountsController],
  providers: [BankAccountsService],
  exports: [BankAccountsService],
})
export class BankAccountsModule {}
