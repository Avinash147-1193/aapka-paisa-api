import { IsEnum, IsOptional, IsString } from 'class-validator';
import { WithdrawalStatus } from '../../../common/enums';

export class UpdateWithdrawalStatusDto {
  @IsEnum(WithdrawalStatus)
  status!: WithdrawalStatus;

  @IsOptional()
  @IsString()
  failureReason?: string;
}
