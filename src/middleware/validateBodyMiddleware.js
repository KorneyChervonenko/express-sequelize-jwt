// src\middleware\validateBodyMiddleware.js

import { HTTP_STATUS, MESSAGE } from '../constants';

function validate(schema) {
	return (req, res, next) => {
		const result = schema.safeParse(req.body);
		if (!result.success) {
			const firstError = result.error.errors[0]?.message || MESSAGE.invalidInput;
			console.error(firstError);
			return res.status(HTTP_STATUS.BAD_REQUEST).json({
				status: MESSAGE.invalidRequest,
				message: firstError,
			});
		}
		req.body = result.data;
		next();
	};
}

export { validate };
