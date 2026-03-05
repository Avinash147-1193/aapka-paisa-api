import { ApiProperty } from '@nestjs/swagger';
import { EmployeeStatus } from '../../../common/enums';

export class EmployeeResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  companyId!: string;

  @ApiProperty()
  employeeCode!: string;

  @ApiProperty()
  fullName!: string;

  @ApiProperty({ required: false, nullable: true })
  email?: string | null;

  @ApiProperty({ required: false, nullable: true })
  phone?: string | null;

  @ApiProperty({ enum: EmployeeStatus })
  status!: EmployeeStatus;

  @ApiProperty()
  dailySalary!: number;

  @ApiProperty({ required: false, nullable: true })
  monthlySalary?: number | null;

  @ApiProperty({ required: false, nullable: true })
  joinedAt?: string | null;
}
