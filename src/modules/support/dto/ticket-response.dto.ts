import { ApiProperty } from '@nestjs/swagger';
import { SupportTicketStatus } from '../../../common/enums';

export class TicketResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  employeeId!: string;

  @ApiProperty()
  subject!: string;

  @ApiProperty({ enum: SupportTicketStatus })
  status!: SupportTicketStatus;

  @ApiProperty()
  createdAt!: Date;
}
