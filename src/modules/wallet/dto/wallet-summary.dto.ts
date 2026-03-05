import { ApiProperty } from '@nestjs/swagger';

export class WalletSummaryDto {
  @ApiProperty()
  availableAmount!: number;

  @ApiProperty()
  totalEarned!: number;

  @ApiProperty()
  totalWithdrawn!: number;
}
