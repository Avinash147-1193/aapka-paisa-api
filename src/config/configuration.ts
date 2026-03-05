export interface AppConfig {
  app: {
    name: string;
    port: number;
    env: string;
  };
  database: {
    host: string;
    port: number;
    username: string;
    password: string;
    name: string;
    logging: boolean;
    synchronize: boolean;
  };
  auth: {
    otpTtlMinutes: number;
    sessionTtlMinutes: number;
  };
}

export default (): AppConfig => ({
  app: {
    name: process.env.APP_NAME ?? 'Aapka Paisa API',
    port: Number(process.env.APP_PORT ?? 3000),
    env: process.env.NODE_ENV ?? 'development',
  },
  database: {
    host: process.env.DB_HOST ?? 'localhost',
    port: Number(process.env.DB_PORT ?? 3306),
    username: process.env.DB_USERNAME ?? '',
    password: process.env.DB_PASSWORD ?? '',
    name: process.env.DB_NAME ?? '',
    logging: (process.env.DB_LOGGING ?? 'false') === 'true',
    synchronize: (process.env.DB_SYNC ?? 'false') === 'true',
  },
  auth: {
    otpTtlMinutes: Number(process.env.OTP_TTL_MINUTES ?? 5),
    sessionTtlMinutes: Number(process.env.SESSION_TTL_MINUTES ?? 720),
  },
});
