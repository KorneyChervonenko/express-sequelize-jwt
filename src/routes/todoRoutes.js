// src\routes\todoRoutes.js

import express from 'express';
import { ROUTE } from '../constants.js';
import {
	createTodo,
	deleteTodo,
	getAllTodo,
	patchTodo,
	updateTodo,
} from '../controllers/todoController.js';
import { validate } from '../middleware/validateMiddleware.js';
import {
	createTodoSchema,
	patchTodoSchema,
	todoIdParamSchema,
	updateTodoSchema,
} from '../schemas/todoSchema.js';

const router = express.Router();

const validateBodyCreate = validate({ schema: createTodoSchema });
const validateBodyUpdate = validate({ schema: updateTodoSchema });
const validateBodyPatch = validate({ schema: patchTodoSchema });
const validateParamsId = validate({ schema: todoIdParamSchema, source: 'params' });

router.get(ROUTE.ROOT, getAllTodo);
router.post(ROUTE.ROOT, validateBodyCreate, createTodo);
router
	.route(ROUTE.ID)
	.all(validateParamsId)
	.put(validateBodyUpdate, updateTodo)
	.patch(validateBodyPatch, patchTodo)
	.delete(deleteTodo);

export default router;
