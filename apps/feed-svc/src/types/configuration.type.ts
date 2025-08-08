export type Configuration = {
  database: {
    host: string;
    port: number;
    name: string;
    username: string;
    password: string;
  };
  redis: {
    host: string;
    port: number;
  };
  svcs: {
    tweetSvc: {
      baseUrl: string;
    };
  };
};
