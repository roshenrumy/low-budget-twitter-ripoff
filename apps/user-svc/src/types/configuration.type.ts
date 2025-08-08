export type Configuration = {
  database: {
    host: string;
    port: number;
    name: string;
    username: string;
    password: string;
  };
  auth: {
    accessTokenSecret: string;
    refreshTokenSecret: string;
    accessTokenExpiration: number;
    refreshTokenExpiration: number;
  };
  redis: {
    host: string;
    port: number;
  };
  saltRounds: number;
};
