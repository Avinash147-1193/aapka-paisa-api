import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpsertBankAccountDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  accountHolderName!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(32)
  accountNumber!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(32)
  confirmAccountNumber!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(16)
  ifscCode!: string;

  @IsOptional()
  @IsBoolean()
  isPrimary?: boolean;
}
