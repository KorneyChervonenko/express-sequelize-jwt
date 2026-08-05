// src\controllers\todoController.js

import { StatusCodes } from 'http-status-codes';
import { MESSAGE } from '../constants.js';
import Todo from '../models/Todo.js';

async function getAllTodo(req, res, next) {
	try {
		const todos = await Todo.findAll({ where: { userId: req.userId } });
		return res.status(StatusCodes.OK).json(todos);
	} catch (error) {
		next(error);
	}
}

async function createTodo(req, res, next) {
	try {
		const { task } = req.body;
		const todo = await Todo.create({ userId: req.userId, task });
		return res.status(StatusCodes.CREATED).json(todo);
	} catch (error) {
		return next(error);
	}
}

async function updateTodo(req, res, next) {
	try {
		const { task, completed } = req.body;
		const { id } = req.params; // how to validate id and should i do it ?!

		const todoToUpdate = await Todo.findOne({ where: { id, userId: req.userId } });
		if (!todoToUpdate) {
			const errMsg = MESSAGE.todoNotFound;
			console.error(errMsg);
			return res.status(StatusCodes.NOT_FOUND).json({ message: errMsg });
		}
		await todoToUpdate.update({ task, completed });
		return res.status(StatusCodes.OK).json({ message: 'todo updated' });
	} catch (error) {
		next(error);
	}
}

async function patchTodo(_req, _res) {}

async function deleteTodo(req, res, next) {
	try {
		const { id } = req.params; // how to validate id and should i do it ?!
		await Todo.destroy({ where: { id, userId: req.userId } });
		return res.sendStatus(StatusCodes.NO_CONTENT);
	} catch (error) {
		return next(error);
	}
}

export { createTodo, deleteTodo, getAllTodo, patchTodo, updateTodo };
