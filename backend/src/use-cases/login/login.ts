import { PrismaUserRepository } from '../../repository/prisma-users-repository';
import { compare } from 'bcryptjs';

import { UserCredentialsInvalidError } from "../errors/user-credetials-invalid";
import { generateToken } from "../../utils/jwt";
import { LoginUseCaseRequest, LoginUseCaseResponse } from './login.types';


export class LoginUseCase {
  constructor(private usersRepository: PrismaUserRepository) {}

  async execute({
    email,
    password,
  }: LoginUseCaseRequest): Promise<LoginUseCaseResponse> {
    const user = await this.usersRepository.findByEmail(email);

    if (!user) {
      throw new UserCredentialsInvalidError();
    }

    const doesPasswordMatches = await compare(password, user.password);

    if (!doesPasswordMatches) {
      throw new UserCredentialsInvalidError();
    }

    const token = generateToken({
      sub: user.id,
      email: user.email,
    });

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      token,
    };
  }
}