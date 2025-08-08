export class NotFollowingException extends Error {
  constructor() {
    super('User is not following this user');
    this.name = 'NotFollowingException';
  }
}
