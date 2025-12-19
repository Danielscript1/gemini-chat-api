import { Request, Response, NextFunction } from 'express';
import { makeRegisterUseCase } from '../../use-cases/factories/makeLRegisterUseCase';
import { UserAlreadyExistsError } from '../../use-cases/errors/users-alredy-exisits-error';

export async function register(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { name, email, password } = req.body;
    const registerUseCase = makeRegisterUseCase();

    const { user, token } = await registerUseCase.execute({
      name: name,
      email: email,
      password: password
    });

    res.status(201).json({
      message: 'Usuário criado com sucesso',
      user,
      token,
    });
  } catch (error) {
     if (error instanceof UserAlreadyExistsError) {
          res.status(409).json({
            message: error.message,
          });
      }

    next(error);
  }
}


