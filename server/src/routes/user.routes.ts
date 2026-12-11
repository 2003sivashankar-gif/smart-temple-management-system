import { Router } from 'express';
import userController from '../controllers/user.controller';
import { validateUser } from '../middleware/validation.middleware';

const router = Router();

router.post('/', validateUser, userController.createUser);
router.get('/', userController.getUsers);
router.get('/:id', userController.getUserById);
router.put('/:id', validateUser, userController.updateUser);
router.delete('/:id', userController.deleteUser);

export default router;