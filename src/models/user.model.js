import sequelize from '../db/connecdb.js';
import { DataTypes } from 'sequelize';

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  firstName: { type: DataTypes.STRING, allowNull: false },
  lastName: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  gender: { type: DataTypes.STRING }
}, {
  tableName: 'users'
});

export default User;
