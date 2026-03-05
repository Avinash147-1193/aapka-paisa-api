import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import {
  TransactionStatus,
  TransactionType,
  WithdrawalStatus,
} from '../../../common/enums';
import { Employee } from '../../employees/entities/employee.entity';
import { BankAccount } from '../../bank-accounts/entities/bank-account.entity';
import { WalletService } from '../../wallet/services/wallet.service';
import { CreateWithdrawalDto } from '../dto/create-withdrawal.dto';
import { UpdateWithdrawalStatusDto } from '../dto/update-withdrawal-status.dto';
import { Transaction } from '../entities/transaction.entity';
import { Withdrawal } from '../entities/withdrawal.entity';
import { PayoutManager } from '../managers/payout.manager';

@Injectable()
export class WithdrawalsService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly walletService: WalletService,
    private readonly payoutManager: PayoutManager,
    @InjectRepository(Withdrawal)
    private readonly withdrawalRepository: Repository<Withdrawal>,
    @InjectRepository(Transaction)
    private readonly transactionRepository: Repository<Transaction>,
    @InjectRepository(BankAccount)
    private readonly bankAccountRepository: Repository<BankAccount>,
  ) {}

  async createWithdrawal(employee: Employee, dto: CreateWithdrawalDto) {
    const bankAccount = await this.bankAccountRepository.findOne({
      where: { id: dto.bankAccountId, employeeId: employee.id },
    });
    if (!bankAccount) {
      throw new NotFoundException('Bank account not found.');
    }

    const summary = await this.walletService.getSummary(employee.id);
    if (dto.amount > summary.availableAmount) {
      throw new BadRequestException('Insufficient available balance.');
    }

    return this.dataSource.transaction(async (manager) => {
      const withdrawalRepo = manager.getRepository(Withdrawal);
      const transactionRepo = manager.getRepository(Transaction);

      const withdrawal = withdrawalRepo.create({
        employeeId: employee.id,
        companyId: employee.companyId,
        bankAccountId: bankAccount.id,
        requestedAmount: dto.amount.toFixed(2),
        feeAmount: '0.00',
        status: WithdrawalStatus.Pending,
        requestedAt: new Date(),
      });

      const savedWithdrawal = await withdrawalRepo.save(withdrawal);

      const transaction = transactionRepo.create({
        withdrawalId: savedWithdrawal.id,
        employeeId: employee.id,
        companyId: employee.companyId,
        type: TransactionType.Debit,
        amount: dto.amount.toFixed(2),
        status: TransactionStatus.Initiated,
      });
      await transactionRepo.save(transaction);

      const payout = await this.payoutManager.initiatePayout(
        savedWithdrawal,
        bankAccount,
      );

      savedWithdrawal.status = payout.status;
      savedWithdrawal.providerReference = payout.providerReference;
      savedWithdrawal.processedAt = new Date();

      return withdrawalRepo.save(savedWithdrawal);
    });
  }

  async updateStatus(id: string, dto: UpdateWithdrawalStatusDto) {
    const withdrawal = await this.withdrawalRepository.findOne({
      where: { id },
    });
    if (!withdrawal) {
      throw new NotFoundException('Withdrawal not found.');
    }

    withdrawal.status = dto.status;
    if (dto.failureReason) {
      withdrawal.failureReason = dto.failureReason;
    }

    if (dto.status === WithdrawalStatus.Completed) {
      withdrawal.completedAt = new Date();
    }

    const updated = await this.withdrawalRepository.save(withdrawal);
    const transaction = await this.transactionRepository.findOne({
      where: { withdrawalId: updated.id },
    });

    if (transaction) {
      transaction.status =
        dto.status === WithdrawalStatus.Completed
          ? TransactionStatus.Success
          : dto.status === WithdrawalStatus.Failed
            ? TransactionStatus.Failed
            : TransactionStatus.Initiated;
      await this.transactionRepository.save(transaction);
    }

    return updated;
  }

  async getById(id: string) {
    const withdrawal = await this.withdrawalRepository.findOne({
      where: { id },
    });
    if (!withdrawal) {
      throw new NotFoundException('Withdrawal not found.');
    }
    return withdrawal;
  }

  listForEmployee(employeeId: string) {
    return this.withdrawalRepository.find({
      where: { employeeId },
      order: { requestedAt: 'DESC' },
    });
  }
}
