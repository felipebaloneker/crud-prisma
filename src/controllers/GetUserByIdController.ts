import { Request, Response, NextFunction } from 'express';
import { prismaClient } from '../database/prismaClient';
import { AppError } from '../errors/AppError';

export async function GetUserByIdController(
    request: Request,
    response: Response,
    next: NextFunction
) {
    try {
        const { id } = request.params;

        const user = await prismaClient.user.findUnique({
            where: { id: Number(id) },
        });

        if (!user) {
            throw new AppError('User not found', 404);
        }

        return response.json(user);
    } catch (error) {
        next(error);
    }
}
