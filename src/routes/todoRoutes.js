// src\routes\todoRoutes.js

import express from 'express';
import { ROUTE } from '../constants';
import {
	createTodo,
	deleteTodo,
	getAllTodo,
	patchTodo,
	updateTodo,
} from '../controllers/todoController';
import { validate } from '../middleware/validateBodyMiddleware';
import { createTodoSchema, patchTodoSchema, updateTodoSchema } from '../schemas/todoSchema';

const router = express.Router();

router.get(ROUTE.ROOT, getAllTodo);
router.post(ROUTE.ROOT, validate(createTodoSchema), createTodo);
router.put(ROUTE.ID, validate(updateTodoSchema), updateTodo);
router.patch(ROUTE.ID, validate(patchTodoSchema), patchTodo);
router.delete(ROUTE.ID, deleteTodo);

export default router;
