import { Request, Response, NextFunction } from 'express';
import { userService } from '../services/UserService';

export async function GetUserByIdController(
    request: Request,
    response: Response,
    next: NextFunction
) {
    try {
        const user = await userService.findById(Number(request.params.id));
        return response.json(user);
    } catch (error) {
        next(error);
    }
}
