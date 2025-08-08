export type RequestConfigType = {
  service: 'user' | 'tweet' | 'feed';
  path: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  successMessage: string;
};
