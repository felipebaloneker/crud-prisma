import { Request, Response } from 'express';
import { prismaClient } from '../database/prismaClient';

export async function UpdateUserController(
    request: Request,
    response: Response
) {
    const { id } = request.params;
    const { name, email } = request.body;

    const existing = await prismaClient.user.findUnique({
        where: { id: Number(id) },
    });

    if (!existing) {
        return response.status(404).json({ error: 'User not found' });
    }

    const user = await prismaClient.user.update({
        where: { id: Number(id) },
        data: { name, email },
    });

    return response.json(user);
}
