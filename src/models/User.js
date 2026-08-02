// src\models\User.js

import { DataTypes } from 'sequelize';
import sequelize from '../db.js';

const User = sequelize.define('User', {
	username: {
		type: DataTypes.STRING,
		unique: true,
		allowNull: false,
	},
	password: {
		type: DataTypes.STRING,
		allowNull: false,
	},
});

User.prototype.toJSON = function () {
	const values = { ...this.get() };
	delete values.password;
	return values;
};

export default User;
