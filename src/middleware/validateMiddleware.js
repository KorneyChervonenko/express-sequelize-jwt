// src\middleware\validateMiddleware.js

import { HTTP_STATUS, MESSAGE } from '../constants.js';

function validate({ schema, source = 'body' }) {
	return (req, res, next) => {
		// console.log(source);
		const result = schema.safeParse(req[source]);
		// console.log(result);
		if (!result.success) {
			const firstError = result.error?.issues[0]?.message || MESSAGE.invalidInput;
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
