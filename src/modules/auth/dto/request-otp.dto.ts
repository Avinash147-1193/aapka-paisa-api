import { IsEnum, IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { OtpChannel, OtpPurpose } from '../../../common/enums';

export class RequestOtpDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  target!: string;

  @IsEnum(OtpChannel)
  channel!: OtpChannel;

  @IsEnum(OtpPurpose)
  purpose!: OtpPurpose;
}
