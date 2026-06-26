import { Request, Response, NextFunction } from 'express';

export function validateBody(requiredFields: string[]) {
    return (request: Request, response: Response, next: NextFunction) => {
        const missing = requiredFields.filter((field) => !request.body[field]);

        if (missing.length > 0) {
            return response.status(400).json({
                error: 'Missing required fields',
                fields: missing,
            });
        }

        next();
    };
}
