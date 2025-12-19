import { Request, Response, NextFunction } from 'express';
import { makeCreateMessageUseCase } from '../../use-cases/factories/makeCreateMessageUseCase';

export async function createMessage(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.userId!;
    const { content, role } = req.body;

    const createMessageUseCase = makeCreateMessageUseCase();

    const { message } = await createMessageUseCase.execute({
      content,
      role,
      userId,
    });

    res.status(201).json({
      success: true,
      message: 'Mensagem criada com sucesso',
      data: {
        message,
      },
    });
  } catch (error) {
    next(error);
  }
}

