export class InvalidRefreshTokenException extends Error {
  constructor() {
    super('Invalid refresh token');
  }
}
