export class NoSessionFoundException extends Error {
  constructor() {
    super('No active session found that corresponds to provided refresh token');
  }
}
