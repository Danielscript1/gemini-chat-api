import { hash } from 'bcryptjs';
import { UserAlreadyExistsError } from '../errors/users-alredy-exisits-error';
import { RegisterUseCaseRequest, RegisterUseCaseResponse } from "./register.types";
import { PrismaUserRepository } from '../../repository/prisma-users-repository';
import { generateToken } from '../../utils/jwt';


export class RegisterUseCase {
    
  constructor(private usersRepository: PrismaUserRepository) {}

  async execute({
    name,
    email,
    password
  }: RegisterUseCaseRequest): Promise<RegisterUseCaseResponse> {
    const userWithSameEmail = await this.usersRepository.findByEmail(email);

    if (userWithSameEmail) {
      throw new UserAlreadyExistsError();
    }

    const password_hash = await hash(password, 6);
    const newUser = await this.usersRepository.createUser({
      name,
      password: password_hash,
      email
    });

    const token = generateToken({
      sub: newUser.id,
      email: newUser.email,
    });

    return {
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
      },
      token
    };
  }
} 