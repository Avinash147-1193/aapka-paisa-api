import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WithdrawalStatus } from '../../../common/enums';
import { CreateEarningEntryDto } from '../dto/create-earning-entry.dto';
import { EarningEntry } from '../entities/earning-entry.entity';
import { Withdrawal } from '../../withdrawals/entities/withdrawal.entity';

@Injectable()
export class WalletService {
  constructor(
    @InjectRepository(EarningEntry)
    private readonly earningRepository: Repository<EarningEntry>,
    @InjectRepository(Withdrawal)
    private readonly withdrawalRepository: Repository<Withdrawal>,
  ) {}

  async addEarningEntry(dto: CreateEarningEntryDto) {
    const entry = this.earningRepository.create({
      employeeId: dto.employeeId,
      companyId: dto.companyId,
      amount: dto.amount.toFixed(2),
      entryDate: dto.entryDate,
      source: dto.source,
    });

    return this.earningRepository.save(entry);
  }

  async getSummary(employeeId: string) {
    const totalEarned = await this.getTotalEarned(employeeId);
    const totalWithdrawn = await this.getTotalWithdrawn(employeeId);
    return {
      totalEarned,
      totalWithdrawn,
      availableAmount: Math.max(totalEarned - totalWithdrawn, 0),
    };
  }

  async getTotalEarned(employeeId: string) {
    const result = await this.earningRepository
      .createQueryBuilder('entry')
      .select('COALESCE(SUM(entry.amount), 0)', 'sum')
      .where('entry.employee_id = :employeeId', { employeeId })
      .getRawOne<{ sum: string }>();

    return Number(result?.sum ?? 0);
  }

  async getTotalWithdrawn(employeeId: string) {
    const result = await this.withdrawalRepository
      .createQueryBuilder('withdrawal')
      .select('COALESCE(SUM(withdrawal.requested_amount), 0)', 'sum')
      .where('withdrawal.employee_id = :employeeId', { employeeId })
      .andWhere('withdrawal.status != :status', {
        status: WithdrawalStatus.Failed,
      })
      .getRawOne<{ sum: string }>();

    return Number(result?.sum ?? 0);
  }

  async getEarningHistory(employeeId: string, range?: '3d' | '7d' | 'month') {
    const qb = this.earningRepository
      .createQueryBuilder('entry')
      .where('entry.employee_id = :employeeId', { employeeId })
      .orderBy('entry.entry_date', 'DESC');

    const startDate = this.getRangeStart(range);
    if (startDate) {
      qb.andWhere('entry.entry_date >= :startDate', { startDate });
    }

    return qb.getMany();
  }

  async getWithdrawalHistory(
    employeeId: string,
    range?: '3d' | '7d' | 'month',
  ) {
    const qb = this.withdrawalRepository
      .createQueryBuilder('withdrawal')
      .where('withdrawal.employee_id = :employeeId', { employeeId })
      .orderBy('withdrawal.requested_at', 'DESC');

    const startDate = this.getRangeStart(range);
    if (startDate) {
      qb.andWhere('withdrawal.requested_at >= :startDate', { startDate });
    }

    return qb.getMany();
  }

  private getRangeStart(range?: '3d' | '7d' | 'month') {
    if (!range) return null;

    const now = new Date();
    if (range === 'month') {
      return new Date(now.getFullYear(), now.getMonth(), 1);
    }

    const days = range === '3d' ? 3 : 7;
    const start = new Date();
    start.setDate(now.getDate() - days);
    return start;
  }
}
