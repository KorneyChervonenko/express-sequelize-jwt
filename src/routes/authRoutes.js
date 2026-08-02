// src\routes\authRoutes.js

import express from 'express';
import { ROUTE } from '../constants.js';
import { login, register } from '../controllers/authController.js';
import { validate } from '../middleware/validateMiddleware.js';
import { loginSchema, registerSchema } from '../schemas/userSchema.js';

const router = express.Router();

const validateBodyRegister = validate({ schema: registerSchema });
const validateBodyLogin = validate({ schema: loginSchema });

router.post(ROUTE.REGISTER, validateBodyRegister, register);
router.post(ROUTE.LOGIN, validateBodyLogin, login);

export default router;
