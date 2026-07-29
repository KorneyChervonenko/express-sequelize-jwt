// src\server.js
console.clear();
console.log('script starts...');

import path from 'node:path';
import url from 'node:url';
import express from 'express';

import { ROUTE, SERVER_HOST, SERVER_PORT } from './constants.js';

const app = express();
app.use(express.json());

const __fileName = url.fileURLToPath(import.meta.url);
const __dirName = path.dirname(__fileName);
const __pathToStatic = path.join(__dirName, '../public');
app.use(express.static(__pathToStatic));

const indexHTMLPath = path.resolve(__dirName, '..', 'public', 'index.html');

app.get(ROUTE.ROOT, (_req, res) => {
	return res.sendFile(indexHTMLPath);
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
