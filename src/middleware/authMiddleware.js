// src\middleware\authMiddleware.js

import { StatusCodes } from 'http-status-codes';
import jwt from 'jsonwebtoken';
import { MESSAGE } from '../constants.js';
import User from '../models/User.js';

async function verifyToken(req, res, next) {
	const authHeader = req.headers?.authorization;
	if (!authHeader?.toLowerCase().startsWith('bearer ')) {
		return res.status(StatusCodes.UNAUTHORIZED).json({ message: MESSAGE.invalidToken });
	}

	try {
		const token = authHeader.split(' ')[1];
		const decoded = jwt.verify(token, process.env.JWT_SECRET);
		const user = await User.findByPk(decoded.id);
		if (!user) {
			return res.status(StatusCodes.NOT_FOUND).json({ message: MESSAGE.userNotFound });
		}
		req.userId = user.id;
		return next();
	} catch (error) {
		console.error(error);
		return res.status(StatusCodes.UNAUTHORIZED).json({ message: MESSAGE.invalidToken });
	}
}

export { verifyToken };
