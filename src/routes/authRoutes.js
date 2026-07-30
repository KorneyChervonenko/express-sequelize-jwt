// src\routes\authRoutes.js

import express from 'express';
import { ROUTE } from '../constants';
import { mockResponse200 } from '../controllers/mockController';

const router = express.Router();

router.post(ROUTE.REGISTER, mockResponse200);
router.post(ROUTE.LOGIN, mockResponse200);

export default router;
