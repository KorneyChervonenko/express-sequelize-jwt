// src\middleware\errorHandler.js
import { ReasonPhrases, StatusCodes } from 'http-status-codes';
import { MESSAGE } from '../constants.js';

function errorHandler(err, _req, res, _next) {
	if (['SequelizeValidationError', 'SequelizeUniqueConstraintError'].includes(err.name)) {
		const errMsg = err.errors[0]?.message || ReasonPhrases.BAD_REQUEST;
		console.error(errMsg);
		return res.status(StatusCodes.BAD_REQUEST).json({
			status: MESSAGE.invalidRequest,
			message: errMsg,
		});
	}

	const errMsg = `
		${ReasonPhrases.INTERNAL_SERVER_ERROR}, 
		${err}
		`;
	console.error(errMsg);
	return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
		status: MESSAGE.fail,
		message: errMsg,
	});
}

export { errorHandler };
