import { z } from 'zod';

const registerSchema = z.object({
	username: z.string().min(1, 'Username is required').trim(),
	password: z.string().min(1, 'Password is required').max(255).trim(),
});

export { registerSchema };
