import { ApiProperty } from '@nestjs/swagger';
import { KycStatus } from '../../../common/enums';

export class KycResponseDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  employeeId!: string;

  @ApiProperty({ enum: KycStatus })
  status!: KycStatus;

  @ApiProperty()
  fullName!: string;

  @ApiProperty()
  dob!: string;

  @ApiProperty()
  panNumber!: string;

  @ApiProperty()
  addressLine1!: string;

  @ApiProperty()
  city!: string;

  @ApiProperty()
  state!: string;

  @ApiProperty()
  pincode!: string;

  @ApiProperty({ required: false, nullable: true })
  selfieUrl?: string | null;

  @ApiProperty({ required: false, nullable: true })
  ckycNumber?: string | null;
}
