import { ApiProperty } from '@nestjs/swagger';
import { EmployeeResponseDto } from '../../employees/dto/employee-response.dto';

export class AuthResponseDto {
  @ApiProperty({ required: false, nullable: true })
  sessionToken?: string | null;

  @ApiProperty({ required: false, nullable: true, type: EmployeeResponseDto })
  employee?: EmployeeResponseDto | null;

  @ApiProperty()
  requiresOnboarding!: boolean;
}
