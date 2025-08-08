import { Configuration } from './types';

export const configuration = (): Configuration => ({
  auth: {
    accessTokenSecret: process.env.AUTH_ACCESS_TOKEN_SECRET as string,
    accessTokenExpiration: parseInt(
      process.env.AUTH_ACCESS_TOKEN_EXPIRATION_IN_SECONDS as string,
    ),
  },
  redis: {
    host: process.env.REDIS_HOST as string,
    port: parseInt(process.env.REDIS_PORT as string, 10),
  },
  svcs: {
    userSvc: {
      baseUrl: process.env.USER_SVC_BASE_URL as string,
    },
    tweetSvc: {
      baseUrl: process.env.TWEET_SVC_BASE_URL as string,
    },
    feedSvc: {
      baseUrl: process.env.FEED_SVC_BASE_URL as string,
    },
  },
});
