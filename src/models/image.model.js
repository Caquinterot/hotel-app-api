import sequelize from '../db/connecdb.js';
import { DataTypes } from 'sequelize';

const Image = sequelize.define('Image', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  url: { type: DataTypes.STRING, allowNull: false },
  publicId: { type: DataTypes.STRING, allowNull: false },
  hotelId: { type: DataTypes.INTEGER }
}, { tableName: 'images' });

export default Image;
