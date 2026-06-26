import { Request, Response, NextFunction } from 'express';
import { prismaClient } from '../database/prismaClient';
import { AppError } from '../errors/AppError';

export async function DeleteUserController(
    request: Request,
    response: Response,
    next: NextFunction
) {
    try {
        const { id } = request.params;

        const existing = await prismaClient.user.findUnique({
            where: { id: Number(id) },
        });

        if (!existing) {
            throw new AppError('User not found', 404);
        }

        await prismaClient.user.delete({
            where: { id: Number(id) },
        });

        return response.status(204).send();
    } catch (error) {
        next(error);
    }
}
