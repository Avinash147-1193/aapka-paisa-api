import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class VerifyOtpDto {
  @IsString()
  @IsNotEmpty()
  sessionId!: string;

  @IsString()
  @MaxLength(6)
  code!: string;
}
