import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentEmployee } from '../../../common/decorators';
import { Employee } from '../../employees/entities/employee.entity';
import { SessionAuthGuard } from '../../auth/guards/session-auth.guard';
import { SubmitKycDto } from '../dto/submit-kyc.dto';
import { toKycResponse } from '../mappers/kyc.mapper';
import { KycService } from '../services/kyc.service';

@ApiTags('kyc')
@Controller('kyc')
@UseGuards(SessionAuthGuard)
export class KycController {
  constructor(private readonly kycService: KycService) {}

  @Post()
  async submitKyc(@CurrentEmployee() employee: Employee, @Body() dto: SubmitKycDto) {
    const profile = await this.kycService.submit(employee, dto);
    return toKycResponse(profile);
  }

  @Get('me')
  async getMyKyc(@CurrentEmployee() employee: Employee) {
    const profile = await this.kycService.getByEmployee(employee.id);
    return toKycResponse(profile);
  }
}
