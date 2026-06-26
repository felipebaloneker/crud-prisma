import { Request, Response } from 'express';
import { prismaClient } from '../database/prismaClient';

export async function DeleteUserController(
    request: Request,
    response: Response
) {
    const { id } = request.params;

    const existing = await prismaClient.user.findUnique({
        where: { id: Number(id) },
    });

    if (!existing) {
        return response.status(404).json({ error: 'User not found' });
    }

    await prismaClient.user.delete({
        where: { id: Number(id) },
    });

    return response.status(204).send();
}
