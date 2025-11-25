import sequelize from '../db/connecdb.js';
import { DataTypes } from 'sequelize';

const Review = sequelize.define(
	'Review',
	{
		id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
		rating: { type: DataTypes.INTEGER, allowNull: false },
		comment: { type: DataTypes.TEXT },
		userId: { type: DataTypes.INTEGER },
		hotelId: { type: DataTypes.INTEGER },
	},
	{ tableName: 'reviews' },
);

export default Review;
