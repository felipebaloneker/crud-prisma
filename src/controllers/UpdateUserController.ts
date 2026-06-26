import { Request, Response, NextFunction } from 'express';
import { userService } from '../services/UserService';

export async function UpdateUserController(
    request: Request,
    response: Response,
    next: NextFunction
) {
    try {
        const { name, email } = request.body;
        const user = await userService.update(Number(request.params.id), { name, email });
        return response.json(user);
    } catch (error) {
        next(error);
    }
}
