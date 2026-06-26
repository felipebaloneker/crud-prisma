import { Request, Response, NextFunction } from 'express';
import { prismaClient } from '../database/prismaClient';

export async function GetUsersController(
    request: Request,
    response: Response,
    next: NextFunction
) {
    try {
        const users = await prismaClient.user.findMany();

        return response.json(users);
    } catch (error) {
        next(error);
    }
}
