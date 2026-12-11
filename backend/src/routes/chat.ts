import { Router, Request, Response } from 'express';
import Joi from 'joi';
import { authenticateToken } from '../middleware/auth';
import { chatService } from '../services/ChatService';
import { asyncHandler } from '../utils/asyncHandler';
import { AppError } from '../utils/errors';

const router = Router();

// POST /api/chat/sessions/:sessionId/messages - Send message
router.post(
  '/sessions/:sessionId/messages',
  authenticateToken,
  asyncHandler(async (req: Request, res: Response) => {
    const { sessionId } = req.params;
    const { message } = req.body;
    const userId = (req as any).user?.id;

    // Validation
    const schema = Joi.object({
      message: Joi.string().required().max(500),
    });

    const { error, value } = schema.validate({ message });
    if (error) {
      throw new AppError(error.details[0].message, 400);
    }

    const chatMessage = await chatService.sendMessage(sessionId, userId, value.message);

    res.status(201).json({
      success: true,
      data: chatMessage,
    });
  })
);

// GET /api/chat/sessions/:sessionId/messages - Get message history
router.get(
  '/sessions/:sessionId/messages',
  authenticateToken,
  asyncHandler(async (req: Request, res: Response) => {
    const { sessionId } = req.params;
    const { limit = '50', offset = '0' } = req.query;

    // Validation
    const schema = Joi.object({
      limit: Joi.number().integer().min(1).max(100).default(50),
      offset: Joi.number().integer().min(0).default(0),
    });

    const { error, value } = schema.validate({ limit: parseInt(limit as string), offset: parseInt(offset as string) });
    if (error) {
      throw new AppError(error.details[0].message, 400);
    }

    const { messages, total } = await chatService.getMessageHistory(
      sessionId,
      value.limit,
      value.offset
    );

    res.json({
      success: true,
      data: {
        messages,
        pagination: {
          limit: value.limit,
          offset: value.offset,
          total,
        },
      },
    });
  })
);

// DELETE /api/chat/messages/:messageId - Delete message
router.delete(
  '/messages/:messageId',
  authenticateToken,
  asyncHandler(async (req: Request, res: Response) => {
    const { messageId } = req.params;
    const userId = (req as any).user?.id;

    await chatService.deleteMessage(messageId, userId);

    res.json({
      success: true,
      message: 'Message deleted',
    });
  })
);

// GET /api/chat/sessions/:sessionId/search - Search messages
router.get(
  '/sessions/:sessionId/search',
  authenticateToken,
  asyncHandler(async (req: Request, res: Response) => {
    const { sessionId } = req.params;
    const { query, limit = '20' } = req.query;

    // Validation
    const schema = Joi.object({
      query: Joi.string().required().min(1).max(100),
      limit: Joi.number().integer().min(1).max(50).default(20),
    });

    const { error, value } = schema.validate({ query, limit: parseInt(limit as string) });
    if (error) {
      throw new AppError(error.details[0].message, 400);
    }

    const messages = await chatService.searchMessages(sessionId, value.query, value.limit);

    res.json({
      success: true,
      data: messages,
    });
  })
);

export default router;
