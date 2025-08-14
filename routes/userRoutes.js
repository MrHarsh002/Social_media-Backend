import express from 'express'
import { getAllUsers, loginUser, registerUser } from '../controllers/userController.js';
import { verifyToken } from '../middleware/verifyToken.js';

const userRouter = express.Router();

userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);
userRouter.get('/all-users', verifyToken, getAllUsers);

export default userRouter;