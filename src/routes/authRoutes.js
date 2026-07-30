// src\routes\authRoutes.js

import express from 'express';
import { ROUTE } from '../constants';
import { login, register } from '../controllers/authController';

// import { mockResponse200 } from '../controllers/mockController';

const router = express.Router();

router.post(ROUTE.REGISTER, register);
router.post(ROUTE.LOGIN, login);

export default router;
