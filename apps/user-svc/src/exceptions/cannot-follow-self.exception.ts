export class CannotFollowSelfException extends Error {
  constructor() {
    super('User cannot follow themselves');
    this.name = 'CannotFollowSelfException';
  }
}
