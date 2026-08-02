// src\middleware\validateMiddleware.js

import { HTTP_STATUS, MESSAGE } from '../constants.js';

function validate({ schema, source = 'body' }) {
	return (req, res, next) => {
		const result = schema.safeParse(req[source]);
		if (!result.success) {
			const firstError = result.error.errors[0]?.message || MESSAGE.invalidInput;
			console.error(firstError);
			return res.status(HTTP_STATUS.BAD_REQUEST).json({
				status: MESSAGE.invalidRequest,
				message: firstError,
			});
		}
		req[source] = result.data;
		next();
	};
}

export { validate };
