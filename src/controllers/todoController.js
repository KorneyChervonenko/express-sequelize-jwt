import { HTTP_STATUS } from '../constants';
import Todo from '../models/Todo';

async function getAllTodo(req, res) {
	const todos = await Todo.findAll({ where: { userId: req.userId } });
	return res.status(HTTP_STATUS.OK).json(todos);
}

async function createTodo(req, res) {
	const { task } = req.body;
	const todo = await Todo.create({ userId: req.userId, task });
	return res.status(HTTP_STATUS.CREATED).res.json(todo);
}

async function updateTodo(req, res) {}

async function patchTodo(req, res) {}

async function deleteTodo(req, res) {
	const { id } = req.params;
	await Todo.destroy({ where: { id, userId: req.userId } });
	return res.status(HTTP_STATUS.NO_CONTENT).res.json({ message: 'Todo deleted' });
}

export { createTodo, deleteTodo, getAllTodo, patchTodo, updateTodo };
