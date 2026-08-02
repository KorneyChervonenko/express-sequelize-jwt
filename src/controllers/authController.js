// src\controllers\authController.js

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import { HTTP_STATUS, MESSAGE } from '../constants.js';
import User from '../models/User.js';

async function register(req, res, next) {
	try {
		const { username, password } = req.body;
		const existingUser = await User.findOne({ where: { username } });
		if (existingUser) {
			return res.status(HTTP_STATUS.CONFLICT).json({
				status: MESSAGE.fail,
				message: `username "${username}" is already taken `,
			});
		}

		const hashedPassword = await bcrypt.hash(password, 10);

		const newUser = await User.create({
			username,
			password: hashedPassword,
		});

		const token = generateToken({ id: newUser.id, username });

		return res.status(HTTP_STATUS.CREATED).json({
			token,
			user: newUser,
			// password removed on model level
		});
	} catch (error) {
		return next(error);
	}
}

async function login(req, res, next) {
	try {
		const { username, password } = req.body;

		const user = await User.findOne({ where: { username } });
		if (!user) return res.status(HTTP_STATUS.NOT_FOUND).json({ message: MESSAGE.userNotFound });

		const isPasswordMatch = await bcrypt.compare(password, user.password);
		if (!isPasswordMatch) {
			return res.status(HTTP_STATUS.UNAUTHORIZED).json({ message: MESSAGE.invalidCredentials });
		}

		const token = generateToken({ id: user.id, username });

		return res.status(HTTP_STATUS.OK).json({
			token,
			user,
			// password removed on model level
		});
	} catch (error) {
		return next(error);
	}
}

function generateToken(payload) {
	const privateKey = process.env.JWT_SECRET;
	return jwt.sign(payload, privateKey, { expiresIn: '24h' });
}

export { login, register };
