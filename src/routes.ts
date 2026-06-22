import { Router } from 'express';
import { CreateUserController } from './controllers/CreateUserController';
import { GetUsersController } from './controllers/GetUsersController';
import { GetUserByIdController } from './controllers/GetUserByIdController';
import { UpdateUserController } from './controllers/UpdateUserController';
import { DeleteUserController } from './controllers/DeleteUserController';

const router = Router();

router.post('/user', CreateUserController);
router.get('/users', GetUsersController);
router.get('/user/:id', GetUserByIdController);
router.put('/user/:id', UpdateUserController);
router.delete('/user/:id', DeleteUserController);

export default router;
