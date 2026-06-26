import { Request, Response, NextFunction } from 'express';
import { prismaClient } from '../database/prismaClient';
import { AppError } from '../errors/AppError';

export async function UpdateUserController(
    request: Request,
    response: Response,
    next: NextFunction
) {
    try {
        const { id } = request.params;
        const { name, email } = request.body;

        const existing = await prismaClient.user.findUnique({
            where: { id: Number(id) },
        });

        if (!existing) {
            throw new AppError('User not found', 404);
        }

        const user = await prismaClient.user.update({
            where: { id: Number(id) },
            data: { name, email },
        });

        return response.json(user);
    } catch (error) {
        next(error);
    }
}
