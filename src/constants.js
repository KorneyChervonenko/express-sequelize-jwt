// src\constants.js
const ROUTE = {
	ROOT: '/',
	REGISTER: '/register',
	LOGIN: '/login',
	ID: '/:id',
	AUTH: '/auth',
	TODOS: '/todos',
};

const MESSAGE = {
	fail: 'fail',
	success: 'success',
	invalidInput: 'invalid input',
	invalidCredentials: 'invalid credentials',
	invalidToken: 'invalid token',
	internalServerError: 'Internal server error',
	invalidRequest: 'invalid request',
	userNotFound: 'User not found',
	usernameAlreadyTaken: 'Username is already taken',
	todoNotFound: 'todo not found',
};

// const HTTP_STATUS = {
// 	OK: 200,
// 	CREATED: 201,
// 	NO_CONTENT: 204,
// 	BAD_REQUEST: 400,
// 	UNAUTHORIZED: 401,
// 	FORBIDDEN: 403,
// 	NOT_FOUND: 404,
// 	METHOD_NOT_ALLOWED: 405,
// 	CONFLICT: 409,
// 	UNPROCESSABLE_ENTITY: 422,
// 	INTERNAL_ERROR: 500,
// };

const SERVER_PORT = 3000;
const SERVER_HOST = '127.0.0.1';
const PUBLIC_DIR_NAME = 'public';

const DEFAULT_TASK = 'Hello :) Add your first todo!';

export { DEFAULT_TASK, MESSAGE, PUBLIC_DIR_NAME, ROUTE, SERVER_HOST, SERVER_PORT };
