import { Request, Response, NextFunction } from 'express';

export function validateIdParam(
    request: Request,
    response: Response,
    next: NextFunction
) {
    const id = Number(request.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return response.status(400).json({ error: 'Invalid id param: must be a positive integer' });
    }

    next();
}
