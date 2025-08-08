export class UserNotFoundException extends Error {
  constructor(
    field: 'id' | 'username' | 'email' | 'publicId',
    value: string | number,
  ) {
    super(`User not found with ${field}: ${value}`);

    this.name = 'UserNotFoundException';
  }
}
