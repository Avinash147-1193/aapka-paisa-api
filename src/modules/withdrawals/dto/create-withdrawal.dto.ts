import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateWithdrawalDto {
  @IsString()
  @IsNotEmpty()
  bankAccountId!: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  amount!: number;
}
