import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { SupportMessageSender } from '../../../common/enums';

export class AddMessageDto {
  @IsString()
  @IsNotEmpty()
  message!: string;

  @IsOptional()
  @IsEnum(SupportMessageSender)
  sender?: SupportMessageSender;
}
