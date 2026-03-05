import { IsIn, IsOptional } from 'class-validator';

export class WalletRangeQueryDto {
  @IsOptional()
  @IsIn(['3d', '7d', 'month'])
  range?: '3d' | '7d' | 'month';
}
