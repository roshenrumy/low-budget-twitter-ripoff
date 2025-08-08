export type Configuration = {
  auth: {
    accessTokenSecret: string;
    accessTokenExpiration: number;
  };
  redis: {
    host: string;
    port: number;
  };
  svcs: {
    userSvc: {
      baseUrl: string;
    };
    tweetSvc: {
      baseUrl: string;
    };
    feedSvc: {
      baseUrl: string;
    };
  };
};
