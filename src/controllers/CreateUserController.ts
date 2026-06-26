import { Request, Response, NextFunction } from 'express';
import { userService } from '../services/UserService';

export async function CreateUserController(
    request: Request,
    response: Response,
    next: NextFunction
) {
    try {
        const { name, email } = request.body;
        const user = await userService.create({ name, email });
        return response.status(201).json(user);
    } catch (error) {
        next(error);
    }
}
