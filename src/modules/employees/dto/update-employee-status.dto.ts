import { IsEnum } from 'class-validator';
import { EmployeeStatus } from '../../../common/enums';

export class UpdateEmployeeStatusDto {
  @IsEnum(EmployeeStatus)
  status!: EmployeeStatus;
}
