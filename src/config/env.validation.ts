import { plainToInstance } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
  validateSync,
} from 'class-validator';

export enum AppEnvironment {
  Development = 'development',
  Test = 'test',
  Production = 'production',
}

class EnvironmentVariables {
  @IsEnum(AppEnvironment)
  @IsOptional()
  NODE_ENV: AppEnvironment = AppEnvironment.Development;

  @IsString()
  @IsOptional()
  APP_NAME = 'Aapka Paisa API';

  @IsInt()
  @Min(1)
  @Max(65535)
  @IsOptional()
  APP_PORT = 3000;

  @IsString()
  @IsOptional()
  DB_HOST = 'localhost';

  @IsInt()
  @Min(1)
  @Max(65535)
  @IsOptional()
  DB_PORT = 3306;

  @IsString()
  @IsNotEmpty()
  DB_USERNAME!: string;

  @IsString()
  @IsOptional()
  DB_PASSWORD = '';

  @IsString()
  @IsNotEmpty()
  DB_NAME!: string;

  @IsOptional()
  @IsString()
  DB_LOGGING = 'false';

  @IsOptional()
  @IsString()
  DB_SYNC = 'false';

  @IsInt()
  @Min(1)
  @Max(60)
  @IsOptional()
  OTP_TTL_MINUTES = 5;

  @IsInt()
  @Min(5)
  @Max(1440)
  @IsOptional()
  SESSION_TTL_MINUTES = 720;
}

export function validateEnv(config: Record<string, unknown>) {
  const validatedConfig = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });
  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });
  if (errors.length > 0) {
    throw new Error(
      `Environment validation failed: ${errors
        .map((error) => JSON.stringify(error.constraints))
        .join(', ')}`,
    );
  }
  return validatedConfig;
}
