import { Router } from 'express';
import { CreateUserController } from './controllers/CreateUserController';
import { GetUsersController } from './controllers/GetUsersController';
import { GetUserByIdController } from './controllers/GetUserByIdController';
import { UpdateUserController } from './controllers/UpdateUserController';
import { DeleteUserController } from './controllers/DeleteUserController';
import { validateBody } from './middlewares/validateBody';
import { validateEmail } from './middlewares/validateEmail';
import { validateIdParam } from './middlewares/validateIdParam';

const router = Router();

router.post('/user', validateBody(['name', 'email']), validateEmail(), CreateUserController);
router.get('/users', GetUsersController);
router.get('/user/:id', validateIdParam, GetUserByIdController);
router.put('/user/:id', validateIdParam, validateEmail(), UpdateUserController);
router.delete('/user/:id', validateIdParam, DeleteUserController);

export default router;
