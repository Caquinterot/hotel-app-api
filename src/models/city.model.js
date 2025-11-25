import sequelize from '../db/connecdb.js';
import { DataTypes } from 'sequelize';

const City = sequelize.define('City', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  country: { type: DataTypes.STRING, allowNull: false },
  countryId: { type: DataTypes.STRING, allowNull: false }
}, { tableName: 'cities' });

export default City;
