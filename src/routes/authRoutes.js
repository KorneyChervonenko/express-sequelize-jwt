// src\routes\authRoutes.js

import express from 'express';
import { ROUTE } from '../constants';
import { login, register } from '../controllers/authController';
import { validate } from '../middleware/validateMiddleware';
import { loginSchema, registerSchema } from '../schemas/userSchema';

const router = express.Router();

const validateBodyRegister = validate({ schema: registerSchema });
const validateBodyLogin = validate({ schema: loginSchema });

router.post(ROUTE.REGISTER, validateBodyRegister, register);
router.post(ROUTE.LOGIN, validateBodyLogin, login);

export default router;
