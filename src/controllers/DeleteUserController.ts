import { Request, Response, NextFunction } from 'express';
import { userService } from '../services/UserService';

export async function DeleteUserController(
    request: Request,
    response: Response,
    next: NextFunction
) {
    try {
        await userService.delete(Number(request.params.id));
        return response.status(204).send();
    } catch (error) {
        next(error);
    }
}
