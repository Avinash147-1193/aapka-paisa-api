import { ApiProperty } from '@nestjs/swagger';
import { WithdrawalStatus } from '../../../common/enums';

export class WithdrawalResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  employeeId!: string;

  @ApiProperty()
  companyId!: string;

  @ApiProperty()
  bankAccountId!: string;

  @ApiProperty()
  requestedAmount!: number;

  @ApiProperty()
  feeAmount!: number;

  @ApiProperty({ enum: WithdrawalStatus })
  status!: WithdrawalStatus;

  @ApiProperty({ required: false, nullable: true })
  failureReason?: string | null;

  @ApiProperty()
  requestedAt!: Date;
}
