// src\controllers\authController.js

import bcrypt from 'bcryptjs';
import { ReasonPhrases, StatusCodes } from 'http-status-codes';
import jwt from 'jsonwebtoken';

import { DEFAULT_TASK, MESSAGE } from '../constants.js';
import Todo from '../models/Todo.js';
import User from '../models/User.js';

async function register(req, res, next) {
	console.log('Registration...');
	try {
		const { username, password } = req.body;
		const existingUser = await User.findOne({ where: { username } });
		if (existingUser) {
			const errMsg = `username "${username}" is already taken`;
			console.error(errMsg);
			return res.status(StatusCodes.CONFLICT).json({
				status: ReasonPhrases.CONFLICT,
				message: errMsg,
			});
		}

		const hashedPassword = await bcrypt.hash(password, 10);

		const newUser = await User.create({
			username,
			password: hashedPassword,
		});

		await Todo.create({
			userId: newUser.id,
			task: DEFAULT_TASK,
		});

		const token = generateToken({ id: newUser.id, username });

		console.log(`User ${newUser.username} is successfuly registered`);

		return res.status(StatusCodes.CREATED).json({
			token,
			user: newUser,
			// password removed on model level
		});
	} catch (error) {
		return next(error);
	}
}

async function login(req, res, next) {
	console.log('Logging in...');

	try {
		const { username, password } = req.body;

		const user = await User.findOne({ where: { username } });
		if (!user) {
			const errMsg = MESSAGE.userNotFound;
			console.error(errMsg);
			return res.status(StatusCodes.NOT_FOUND).json({ message: errMsg });
		}

		const isPasswordMatch = await bcrypt.compare(password, user.password);
		if (!isPasswordMatch) {
			const errMsg = MESSAGE.invalidCredentials;
			console.error(errMsg);
			return res.status(StatusCodes.UNAUTHORIZED).json({ message: errMsg });
		}

		const token = generateToken({ id: user.id, username });

		console.log(`User ${user.username} is successfuly logged in`);
		return res.status(StatusCodes.OK).json({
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
