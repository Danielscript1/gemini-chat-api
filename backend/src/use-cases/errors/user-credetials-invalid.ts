export class UserCredentialsInvalidError extends Error {
  constructor() {
    super('Usuario ou Senha errados.')
  }
}