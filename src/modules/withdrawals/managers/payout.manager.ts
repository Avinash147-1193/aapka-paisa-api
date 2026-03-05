import { Injectable } from '@nestjs/common';
import { WithdrawalStatus } from '../../../common/enums';
import { BankAccount } from '../../bank-accounts/entities/bank-account.entity';
import { Withdrawal } from '../entities/withdrawal.entity';

@Injectable()
export class PayoutManager {
  async initiatePayout(_withdrawal: Withdrawal, _bankAccount: BankAccount) {
    return {
      status: WithdrawalStatus.Processing,
      providerReference: `PO-${Date.now()}`,
    };
  }
}
