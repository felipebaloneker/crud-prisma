import { Request, Response, NextFunction } from 'express';
import { prismaClient } from '../database/prismaClient';
import { parsePagination } from '../utils/parsePagination';

export async function GetUsersController(
    request: Request,
    response: Response,
    next: NextFunction
) {
    try {
        const { page, limit, skip } = parsePagination(request.query);

        const [users, total] = await Promise.all([
            prismaClient.user.findMany({ skip, take: limit }),
            prismaClient.user.count(),
        ]);

        response.setHeader('X-Total-Count', total);
        response.setHeader('X-Page', page);
        response.setHeader('X-Limit', limit);

        return response.json(users);
    } catch (error) {
        next(error);
    }
}
