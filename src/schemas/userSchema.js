// src\schemas\userSchema.js

import { z } from 'zod';

const username = z.string().trim().min(1, 'Username is required');
const password = z.string().trim().min(1, 'Password is required');

const loginSchema = z.object({
	username,
	password,
});

const registerSchema = z.object({
	username: username.max(30, 'Username must be at most 30 characters'),
	password: password.min(6, 'Password must be at least 6 characters'),
});

export { loginSchema, registerSchema };
