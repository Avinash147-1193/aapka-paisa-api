import { IsBoolean, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateCompanyDto {
  @IsString()
  @MaxLength(160)
  name!: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  emailDomain?: string;

  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  totalLimitAmount?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
