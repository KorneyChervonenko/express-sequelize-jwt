// src\routes\authRoutes.js

import express from 'express';
import { ROUTE } from '../constants';
import { login, register } from '../controllers/authController';
import { validate } from '../middleware/validateBodyMiddleware';
import { loginSchema, registerSchema } from '../schemas/userSchema';

const router = express.Router();

router.post(ROUTE.REGISTER, validate(registerSchema), register);
router.post(ROUTE.LOGIN, validate(loginSchema), login);

export default router;
