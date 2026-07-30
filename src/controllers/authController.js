// import bcrypt from 'bcryptjs';
// import express from 'express';
// import jwt from 'jsonwebtoken';

import { HTTP_STATUS, MESSAGE } from '../constants';
import User from '../models/User';

async function register(req, res) {
	try {
		const { username, password } = req.body;
		const newUser = User.build({ username, password });
		await newUser.validate();
		const hashedPassword = await bcrypt.hash(password, 10);
		newUser.password = hashedPassword;
		await newUser.save({ validate: false });

		const token = generateToken({ id: newUser.id, username });

		return res.status(HTTP_STATUS.CREATED).json({
			token,
			user: newUser,
			// password removed on model level
		});
	} catch (error) {
		if (error.name === 'SequelizeValidationError') {
			const errorMessage = error.errors[0].message;
			return res.status(HTTP_STATUS.BAD_REQUEST).json({
				status: MESSAGE.invalidCredentials,
				message: errorMessage,
			});
		}
		console.error(MESSAGE.internalServerError, error);
		return res.status(HTTP_STATUS.INTERNAL_ERROR).json({
			status: MESSAGE.fail,
			message: MESSAGE.internalServerError,
		});
	}
}

async function login(req, res) {
	try {
		const { username, password } = req.body;

		if (!username || !password) {
			return res.status(HTTP_STATUS.BAD_REQUEST).json({
				status: MESSAGE.fail,
				message: MESSAGE.invalidCredentials,
			});
		}

		const user = await User.findOne({ where: { username } });
		if (!user) return res.status(HTTP_STATUS.NOT_FOUND).send({ message: MESSAGE.userNotFound });

		const isPasswordMatch = await bcrypt.compare(password, user.password);
		if (!isPasswordMatch) {
			return res.status(HTTP_STATUS.UNAUTHORIZED).send(MESSAGE.invalidCredentials);
		}

		const token = generateToken({ id: newUser.id, username });

		return res.status(HTTP_STATUS.CREATED).json({
			token,
			user: newUser,
			// password removed on model level
		});
	} catch (error) {
		if (error.name === 'SequelizeValidationError') {
			const errorMessage = error.errors[0].message;
			return res.status(HTTP_STATUS.BAD_REQUEST).json({
				status: MESSAGE.invalidCredentials,
				message: errorMessage,
			});
		}
	}
}

export function generateToken(payload) {
	const privateKey = process.env.JWT_SECRET;
	return jwt.sign(payload, privateKey, { expiresIn: '24h' });
}

export { login, register };
