import { Request, Response, NextFunction } from 'express';
import { makeGetMessageUseCase } from '../../use-cases/factories/makeGetMessageUseCase';
import { ResourceNotFoundError } from '../../use-cases/errors/resource-not-found-error';

export async function getMessage(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id } = req.params;
    const userId = req.userId!;

    const getMessageUseCase = makeGetMessageUseCase();

    const { message } = await getMessageUseCase.execute({
      id,
      userId,
    });

    res.status(200).json({
      success: true,
      message: 'Mensagem encontrada com sucesso',
      data: {
        message,
      },
    });
  } catch (error) {
    if (error instanceof ResourceNotFoundError) {
      res.status(404).json({
        success: false,
        message: error.message,
      });
      return;
    }
    next(error);
  }
}

