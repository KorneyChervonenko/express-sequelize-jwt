// src\schemas\todoSchema.js

import { z } from 'zod';

const task = z
	.string({ required_error: 'Task text is required' })
	.trim()
	.min(1, 'Task cannot be empty')
	.max(255, 'Task is too long');

const completed = z.boolean({
	invalid_type_error: 'Completed must be a boolean',
});

const createTodoSchema = z.object({
	task,
});

const updateTodoSchema = z.object({
	task,
	completed,
});

const patchTodoSchema = z.object({
	task: task.optional(),
	completed: completed.optional(),
});

const todoIdParamSchema = z.object({
	id: z
		.string()
		.regex(/^\d+$/, 'ID must be a number')
		.transform(Number)
		.pipe(z.number().int().positive()),
});

export { createTodoSchema, patchTodoSchema, todoIdParamSchema, updateTodoSchema };
