import sequelize from '../db/connecdb.js';
import { DataTypes } from 'sequelize';

const Booking = sequelize.define('Booking', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  checkIn: { type: DataTypes.DATEONLY, allowNull: false },
  checkOut: { type: DataTypes.DATEONLY, allowNull: false },
  userId: { type: DataTypes.INTEGER },
  hotelId: { type: DataTypes.INTEGER }
}, { tableName: 'bookings' });

export default Booking;
