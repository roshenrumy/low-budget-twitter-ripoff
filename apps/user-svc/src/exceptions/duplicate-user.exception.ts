export class DuplicateUserException extends Error {
  public readonly field: string;
  public constructor(duplicateField: 'email' | 'username', value: string) {
    super(`User with ${duplicateField} "${value}" already exists.`);
    this.name = 'DuplicateUserException';
    this.field = duplicateField;
  }
}
