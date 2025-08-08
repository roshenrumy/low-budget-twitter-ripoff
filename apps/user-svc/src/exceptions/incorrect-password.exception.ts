export class IncorrectUsernameOrPasswordException extends Error {
  constructor() {
    super('Incorrect username or password provided');
    this.name = 'IncorrectUsernameOrPasswordException';
  }
}
