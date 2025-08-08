import { Configuration } from './types';

export default (): Configuration => ({
  database: {
    host: process.env.DB_HOST as string,
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5342,
    name: process.env.DB_NAME as string,
    username: process.env.DB_USERNAME as string,
    password: process.env.DB_PASSWORD as string,
  },
  redis: {
    host: process.env.REDIS_HOST as string,
    port: process.env.REDIS_PORT ? parseInt(process.env.REDIS_PORT) : 6379,
  },
  svcs: {
    tweetSvc: {
      baseUrl: process.env.TWEET_SVC_BASE_URL as string,
    },
  },
});
