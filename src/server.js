// src\server.js
console.clear();
console.log('script starts...');

import path from 'node:path';
import url from 'node:url';
import express from 'express';
import { PUBLIC_DIR_NAME, ROUTE, SERVER_HOST, SERVER_PORT } from './constants.js';
import sequelize from './db.js';
import { verifyToken } from './middleware/authMiddleware.js';
import { errorHandler } from './middleware/errorHandler.js';
import authRoutes from './routes/authRoutes.js';
import todoRoutes from './routes/todoRoutes.js';

sequelize
	.sync({ force: true })
	.then(() => {
		console.log('Database synced');
	})
	.catch((err) => {
		console.error('❌ Connection error:', err);
		process.exit(1);
	});

const app = express();
app.use(express.json());

const __fileName = url.fileURLToPath(import.meta.url);
const __dirName = path.dirname(__fileName);
const __pathToPublic = path.resolve(__dirName, '..', PUBLIC_DIR_NAME);
app.use(express.static(__pathToPublic));

const indexHTMLPath = path.join(__pathToPublic, 'index.html');

app.get(ROUTE.ROOT, (_req, res) => {
	return res.sendFile(indexHTMLPath);
});

app.use(ROUTE.AUTH, authRoutes);
app.use(ROUTE.TODOS, verifyToken, todoRoutes);
app.use(errorHandler);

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
