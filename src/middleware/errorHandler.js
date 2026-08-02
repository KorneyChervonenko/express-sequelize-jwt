// src\middleware\errorHandler.js

import { HTTP_STATUS, MESSAGE } from '../constants.js';

function errorHandler(err, req, res, next) {
	if (['SequelizeValidationError', 'SequelizeUniqueConstraintError'].includes(err.name)) {
		return res.status(HTTP_STATUS.BAD_REQUEST).json({
			status: MESSAGE.invalidRequest,
			message: err.errors[0]?.message || 'Validation error',
		});
	}

	console.error(MESSAGE.internalServerError, err);
	return res.status(HTTP_STATUS.INTERNAL_ERROR).json({
		status: MESSAGE.fail,
		message: MESSAGE.internalServerError,
	});
}

export { errorHandler };
