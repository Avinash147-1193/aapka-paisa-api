import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class VerifyEmployeeDto {
  @IsString()
  @IsNotEmpty()
  companyId!: string;

  @IsString()
  @MaxLength(64)
  employeeCode!: string;
}
