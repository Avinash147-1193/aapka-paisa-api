import { ApiProperty } from '@nestjs/swagger';

export class CompanyResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  name!: string;

  @ApiProperty({ required: false, nullable: true })
  emailDomain?: string | null;

  @ApiProperty()
  totalLimitAmount!: number;

  @ApiProperty()
  totalDisbursedAmount!: number;

  @ApiProperty()
  remainingAmount!: number;

  @ApiProperty()
  isActive!: boolean;

  @ApiProperty()
  createdAt!: Date;
}
