import { join } from 'path';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { AppConfig } from './configuration';

export const getTypeOrmConfig = (
  configService: ConfigService<AppConfig, true>,
): TypeOrmModuleOptions => {
  const database = configService.get('database', { infer: true });

  return {
    type: 'mysql',
    host: database.host,
    port: database.port,
    username: database.username,
    password: database.password,
    database: database.name,
    synchronize: database.synchronize,
    logging: database.logging,
    entities: [join(__dirname, '..', '**', '*.entity{.ts,.js}')],
  };
};
