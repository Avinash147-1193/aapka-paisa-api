import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class SubmitKycDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  fullName!: string;

  @IsString()
  @IsNotEmpty()
  dob!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  panNumber!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  addressLine1!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  city!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  state!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(12)
  pincode!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(32)
  ckycNumber!: string;

  @IsString()
  @IsNotEmpty()
  selfieUrl!: string;
}
