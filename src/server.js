console.clear();
console.log('script starts...');

import path, { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

import { ROUTE, SERVER_HOST, SERVER_PORT } from './constants.js';

const app = express();
app.use(express.json());

app.get(ROUTE.ROOT, (req, res) => {
	return res.sendFile();
});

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
