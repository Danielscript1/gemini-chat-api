import { Request, Response, NextFunction } from 'express';
import { makeLoginUseCase } from '../../use-cases/factories/makeLoginUseCase';
import { UserCredentialsInvalidError } from '../../use-cases/errors/user-credetials-invalid';


export async function login(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {

    const { email, password } = req.body;
    const loginUseCase = makeLoginUseCase();

    const { user, token } = await loginUseCase.execute({
      email: email,
      password: password,
    });

    res.status(200).json({
        message: 'Autenticação realizada com sucesso',
        user,
        token,
      });

  } catch (error) {
    if (error instanceof UserCredentialsInvalidError) {
          res.status(401).json({
            success: false,
            message: error.message,
          });
          return
        }
       next(error);
      }
  }



