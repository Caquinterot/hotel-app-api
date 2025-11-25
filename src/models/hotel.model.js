import sequelize from '../db/connecdb.js';
import { DataTypes } from 'sequelize';

const Hotel = sequelize.define('Hotel', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  price: { type: DataTypes.FLOAT, allowNull: false },
  address: { type: DataTypes.STRING },
  lat: { type: DataTypes.FLOAT },
  lon: { type: DataTypes.FLOAT },
  cityId: { type: DataTypes.INTEGER }
}, { tableName: 'hotels' });

export default Hotel;
