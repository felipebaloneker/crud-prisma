import { Request, Response } from 'express';
import { prismaClient } from '../database/prismaClient';

export async function DeleteUserController(
    request: Request,
    response: Response
) {
    const { id } = request.params;

    await prismaClient.user.delete({
        where: { id: Number(id) },
    });

    return response.status(204).send();
}
