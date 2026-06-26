import { prismaClient } from '../database/prismaClient';
import { AppError } from '../errors/AppError';
import { PaginationParams } from '../utils/parsePagination';

interface CreateUserDTO {
    name: string;
    email: string;
}

interface UpdateUserDTO {
    name?: string;
    email?: string;
}

export class UserService {
    async create(data: CreateUserDTO) {
        const emailInUse = await prismaClient.user.findUnique({
            where: { email: data.email },
        });

        if (emailInUse) {
            throw new AppError('Email already in use', 409);
        }

        return prismaClient.user.create({ data });
    }

    async findAll(pagination: PaginationParams) {
        const { skip, limit } = pagination;

        const [users, total] = await Promise.all([
            prismaClient.user.findMany({ skip, take: limit }),
            prismaClient.user.count(),
        ]);

        return { users, total };
    }

    async findById(id: number) {
        const user = await prismaClient.user.findUnique({ where: { id } });

        if (!user) {
            throw new AppError('User not found', 404);
        }

        return user;
    }

    async update(id: number, data: UpdateUserDTO) {
        await this.findById(id);

        return prismaClient.user.update({ where: { id }, data });
    }

    async delete(id: number) {
        await this.findById(id);

        await prismaClient.user.delete({ where: { id } });
    }
}

export const userService = new UserService();
