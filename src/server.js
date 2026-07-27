'use strict';
console.clear();
console.log('script starts...');

const express = require('express');
const { SERVER_PORT, SERVER_HOST } = require('./constants');

const app = express();
app.use(express.json());
const PORT = process.env.SERVER_PORT ?? SERVER_PORT;
const HOST = process.env.SERVER_HOST ?? SERVER_HOST;

const server = app.listen(PORT, HOST, () => {
	console.log(`Server is started. http://${HOST}:${PORT}`);
});

process.on('SIGINT', () => {
	console.log('SIGINT received. Closing server...');
	server.close(() => {
		console.log('Server closed.');
		process.exit(0);
	});
});

process.on('SIGTERM', () => {
	console.log('SIGTERM received. Closing server...');
	server.close(() => {
		console.log('Server closed.');
		process.exit(0);
	});
});
