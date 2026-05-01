import express from 'express';
import { userRegister } from '../Controller/user.js';

const userRouter = express.Router();

userRouter.get('/register', userRegister);

export default userRouter;