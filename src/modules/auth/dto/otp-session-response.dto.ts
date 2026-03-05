import { ApiProperty } from '@nestjs/swagger';

export class OtpSessionResponseDto {
  @ApiProperty()
  sessionId!: string;

  @ApiProperty()
  expiresAt!: Date;
}
