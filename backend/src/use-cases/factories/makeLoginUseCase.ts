import { PrismaUserRepository } from "../../repository/prisma-users-repository";
import { LoginUseCase } from "../login/login";

export function makeLoginUseCase() {
  const usersRepository = new PrismaUserRepository();
  const credentialsUseCase = new LoginUseCase(usersRepository);
  return credentialsUseCase;
}