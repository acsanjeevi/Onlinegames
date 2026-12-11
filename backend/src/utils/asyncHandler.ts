import { Request, Response, NextFunction } from 'express';
import { AppError } from './errors';

export const asyncHandler = (fn: Function) => (req: Request, res: Response, next: NextFunction) => {
  Promise.resolve(fn(req, res, next)).catch((err) => {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({
        success: false,
        error: err.message,
      });
    }

    console.error('Unexpected error:', err);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  });
};
