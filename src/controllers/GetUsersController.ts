import { Request, Response, NextFunction } from 'express';
import { userService } from '../services/UserService';
import { parsePagination } from '../utils/parsePagination';

export async function GetUsersController(
    request: Request,
    response: Response,
    next: NextFunction
) {
    try {
        const pagination = parsePagination(request.query);
        const { users, total } = await userService.findAll(pagination);

        response.setHeader('X-Total-Count', total);
        response.setHeader('X-Page', pagination.page);
        response.setHeader('X-Limit', pagination.limit);

        return response.json(users);
    } catch (error) {
        next(error);
    }
}
