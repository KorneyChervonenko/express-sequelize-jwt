// src\controllers\todoController.js

import { HTTP_STATUS } from '../constants';
import Todo from '../models/Todo';

async function getAllTodo(req, res, next) {
	try {
		const todos = await Todo.findAll({ where: { userId: req.userId } });
		return res.status(HTTP_STATUS.OK).json(todos);
	} catch (error) {
		next(error);
	}
}

async function createTodo(req, res, next) {
	try {
		const { task } = req.body;
		const todo = await Todo.create({ userId: req.userId, task });
		return res.status(HTTP_STATUS.CREATED).res.json(todo);
	} catch (error) {
		return next(error);
	}
}

async function updateTodo(req, res, next) {
	try {
		const { task, completed } = req.body;
		const { id } = req.params; // how to validate id and should i do it ?!

		const todoToUpdate = await Todo.findOne({ where: { id, userId: req.userId } });
		if (!todoToUpdate)
			return res.status(HTTP_STATUS.NOT_FOUND).json({ message: MESSAGE.todoNotFound });
		await todoToUpdate.update({ task, completed });
		return res.status(HTTP_STATUS.OK).json({ message: 'todo updated' });
	} catch (error) {
		next(error);
	}
}

async function patchTodo(_req, _res) {}

async function deleteTodo(req, res, next) {
	try {
		const { id } = req.params; // how to validate id and should i do it ?!
		await Todo.destroy({ where: { id, userId: req.userId } });
		return res.status(HTTP_STATUS.NO_CONTENT).res.json({ message: 'Todo deleted' });
	} catch (error) {
		return next(error);
	}
}

export { createTodo, deleteTodo, getAllTodo, patchTodo, updateTodo };
