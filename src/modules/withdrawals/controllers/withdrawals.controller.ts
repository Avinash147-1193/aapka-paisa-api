import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentEmployee } from '../../../common/decorators';
import { Employee } from '../../employees/entities/employee.entity';
import { SessionAuthGuard } from '../../auth/guards/session-auth.guard';
import { CreateWithdrawalDto } from '../dto/create-withdrawal.dto';
import { UpdateWithdrawalStatusDto } from '../dto/update-withdrawal-status.dto';
import { toWithdrawalResponse } from '../mappers/withdrawal.mapper';
import { WithdrawalsService } from '../services/withdrawals.service';

@ApiTags('withdrawals')
@Controller('withdrawals')
@UseGuards(SessionAuthGuard)
export class WithdrawalsController {
  constructor(private readonly withdrawalsService: WithdrawalsService) {}

  @Post()
  async createWithdrawal(
    @CurrentEmployee() employee: Employee,
    @Body() dto: CreateWithdrawalDto,
  ) {
    const withdrawal = await this.withdrawalsService.createWithdrawal(
      employee,
      dto,
    );
    return toWithdrawalResponse(withdrawal);
  }

  @Get()
  async listMyWithdrawals(@CurrentEmployee() employee: Employee) {
    const withdrawals = await this.withdrawalsService.listForEmployee(
      employee.id,
    );
    return withdrawals.map(toWithdrawalResponse);
  }

  @Get(':id')
  async getWithdrawal(@Param('id') id: string) {
    const withdrawal = await this.withdrawalsService.getById(id);
    return toWithdrawalResponse(withdrawal);
  }

  @Patch(':id/status')
  async updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateWithdrawalStatusDto,
  ) {
    const withdrawal = await this.withdrawalsService.updateStatus(id, dto);
    return toWithdrawalResponse(withdrawal);
  }
}
