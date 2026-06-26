import { Request, Response } from 'express';
import { prismaClient } from '../database/prismaClient';

export async function CreateUserController(
    request: Request,
    response: Response
) {
    const { name, email } = request.body;

    const emailInUse = await prismaClient.user.findUnique({ where: { email } });

    if (emailInUse) {
        return response.status(409).json({ error: 'Email already in use' });
    }

    const user = await prismaClient.user.create({
        data: { name, email },
    });

    return response.status(201).json(user);
}
