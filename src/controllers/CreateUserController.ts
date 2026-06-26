import { Request, Response, NextFunction } from 'express';
import { prismaClient } from '../database/prismaClient';
import { AppError } from '../errors/AppError';

export async function CreateUserController(
    request: Request,
    response: Response,
    next: NextFunction
) {
    try {
        const { name, email } = request.body;

        const emailInUse = await prismaClient.user.findUnique({ where: { email } });

        if (emailInUse) {
            throw new AppError('Email already in use', 409);
        }

        const user = await prismaClient.user.create({
            data: { name, email },
        });

        return response.status(201).json(user);
    } catch (error) {
        next(error);
    }
}
