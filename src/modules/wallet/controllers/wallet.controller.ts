import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentEmployee } from '../../../common/decorators';
import { Employee } from '../../employees/entities/employee.entity';
import { SessionAuthGuard } from '../../auth/guards/session-auth.guard';
import { CreateEarningEntryDto } from '../dto/create-earning-entry.dto';
import { WalletRangeQueryDto } from '../dto/wallet-range-query.dto';
import { WalletService } from '../services/wallet.service';

@ApiTags('wallet')
@Controller('wallet')
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  @Post('earnings')
  async createEarningEntry(@Body() dto: CreateEarningEntryDto) {
    return this.walletService.addEarningEntry(dto);
  }

  @UseGuards(SessionAuthGuard)
  @Get('summary')
  async getSummary(@CurrentEmployee() employee: Employee) {
    return this.walletService.getSummary(employee.id);
  }

  @UseGuards(SessionAuthGuard)
  @Get('earnings')
  async getEarnings(
    @CurrentEmployee() employee: Employee,
    @Query() query: WalletRangeQueryDto,
  ) {
    const entries = await this.walletService.getEarningHistory(
      employee.id,
      query.range,
    );
    return entries.map((entry) => ({
      id: entry.id,
      amount: Number(entry.amount),
      entryDate: entry.entryDate,
      source: entry.source,
    }));
  }

  @UseGuards(SessionAuthGuard)
  @Get('withdrawals')
  async getWithdrawals(
    @CurrentEmployee() employee: Employee,
    @Query() query: WalletRangeQueryDto,
  ) {
    const withdrawals = await this.walletService.getWithdrawalHistory(
      employee.id,
      query.range,
    );
    return withdrawals.map((withdrawal) => ({
      id: withdrawal.id,
      requestedAmount: Number(withdrawal.requestedAmount),
      status: withdrawal.status,
      requestedAt: withdrawal.requestedAt,
    }));
  }
}
