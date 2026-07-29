// src\routes\todoRoutes.js

import express from 'express';
import { ROUTE } from '../constants';

const router = express.Router();

router.get(ROUTE.ROOT, mockResponse200);
router.post(ROUTE.ROOT, mockResponse200);
router.put(ROUTE.ID, mockResponse200);
router.delete(ROUTE.ID, mockResponse200);

export default router;
