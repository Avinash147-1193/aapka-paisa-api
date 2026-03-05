import { ApiProperty } from '@nestjs/swagger';

export class BankAccountResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  employeeId!: string;

  @ApiProperty()
  accountHolderName!: string;

  @ApiProperty()
  accountNumberMasked!: string;

  @ApiProperty()
  ifscCode!: string;

  @ApiProperty()
  isPrimary!: boolean;
}
