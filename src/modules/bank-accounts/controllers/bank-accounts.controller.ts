import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentEmployee } from '../../../common/decorators';
import { Employee } from '../../employees/entities/employee.entity';
import { SessionAuthGuard } from '../../auth/guards/session-auth.guard';
import { UpsertBankAccountDto } from '../dto/upsert-bank-account.dto';
import { toBankAccountResponse } from '../mappers/bank-account.mapper';
import { BankAccountsService } from '../services/bank-accounts.service';

@ApiTags('bank-accounts')
@Controller('bank-accounts')
@UseGuards(SessionAuthGuard)
export class BankAccountsController {
  constructor(private readonly bankAccountsService: BankAccountsService) {}

  @Post()
  async addBankAccount(
    @CurrentEmployee() employee: Employee,
    @Body() dto: UpsertBankAccountDto,
  ) {
    const account = await this.bankAccountsService.upsert(employee, dto);
    return toBankAccountResponse(account);
  }

  @Get('me')
  async listMyAccounts(@CurrentEmployee() employee: Employee) {
    const accounts = await this.bankAccountsService.findAll(employee.id);
    return accounts.map(toBankAccountResponse);
  }
}
