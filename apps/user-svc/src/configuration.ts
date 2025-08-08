import { Configuration } from './types';

export default (): Configuration => ({
  database: {
    host: process.env.DB_HOST as string,
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5342,
    name: process.env.DB_NAME as string,
    username: process.env.DB_USERNAME as string,
    password: process.env.DB_PASSWORD as string,
  },
  auth: {
    accessTokenSecret: process.env.AUTH_ACCESS_TOKEN_SECRET as string,
    refreshTokenSecret: process.env.AUTH_REFRESH_TOKEN_SECRET as string,
    accessTokenExpiration: parseInt(
      process.env.AUTH_ACCESS_TOKEN_EXPIRATION_IN_SECONDS as string,
    ),
    refreshTokenExpiration: parseInt(
      process.env.AUTH_REFRESH_TOKEN_EXPIRATION_IN_SECONDS as string,
    ),
  },
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: process.env.REDIS_PORT ? parseInt(process.env.REDIS_PORT) : 6379,
  },
  saltRounds: process.env.SALT_ROUNDS ? parseInt(process.env.SALT_ROUNDS) : 10,
});
