import { Router } from 'express';
import * as usersCtrl from '../controllers/users.controller.js';
import auth from '../middlewares/auth.js';

const router = Router();

router.post('/', usersCtrl.register);
router.post('/login', usersCtrl.login);
router.get('/', auth, usersCtrl.listUsers);
router.delete('/:id', auth, usersCtrl.deleteUser);
router.put('/:id', auth, usersCtrl.updateUser);

export default router;
