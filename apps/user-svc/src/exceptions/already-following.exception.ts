export class AlreadyFollowingException extends Error {
  constructor() {
    super('User is already following this user');
    this.name = 'AlreadyFollowingException';
  }
}
