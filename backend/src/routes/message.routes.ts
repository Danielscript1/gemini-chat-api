import { Router } from 'express';
import { createMessage, listMessages, getMessage } from '../controllers/message';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createMessageSchema } from '../utils/validation';

const router = Router();

router.use(authMiddleware);

router.post('/', validate(createMessageSchema), createMessage);
router.get('/', listMessages);
router.get('/:id/conversation', getMessage);

export default router;


