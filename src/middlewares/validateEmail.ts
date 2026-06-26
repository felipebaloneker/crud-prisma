import { Request, Response, NextFunction } from 'express';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(field = 'email') {
    return (request: Request, response: Response, next: NextFunction) => {
        const value = request.body[field];

        if (value && !EMAIL_REGEX.test(value)) {
            return response.status(400).json({ error: 'Invalid email format' });
        }

        next();
    };
}
