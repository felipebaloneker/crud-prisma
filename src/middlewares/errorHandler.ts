import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';

export function errorHandler(
    error: Error,
    request: Request,
    response: Response,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    next: NextFunction
) {
    if (error instanceof AppError) {
        return response.status(error.statusCode).json({ error: error.message });
    }

    console.error(error);

    return response.status(500).json({ error: 'Internal server error' });
}
