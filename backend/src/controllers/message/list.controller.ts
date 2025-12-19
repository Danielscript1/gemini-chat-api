import { Request, Response, NextFunction } from 'express';
import { makeListMessagesUseCase } from '../../use-cases/factories/makeListMessagesUseCase';

export async function listMessages(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const userId = req.userId!;

    const listMessagesUseCase = makeListMessagesUseCase();

    const { messages } = await listMessagesUseCase.execute({
      userId,
    });

    res.status(200).json({
      success: true,
      message: 'Mensagens listadas com sucesso',
      data: {
        messages,
      },
    });
  } catch (error) {
    next(error);
  }
}

