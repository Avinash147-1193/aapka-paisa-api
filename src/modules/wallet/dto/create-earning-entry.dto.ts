import { IsEnum, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { EarningSource } from '../../../common/enums';

export class CreateEarningEntryDto {
  @IsString()
  @IsNotEmpty()
  employeeId!: string;

  @IsString()
  @IsNotEmpty()
  companyId!: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  amount!: number;

  @IsString()
  @IsNotEmpty()
  entryDate!: string;

  @IsEnum(EarningSource)
  source!: EarningSource;
}
