import sequelize from '../db/connecdb.js';

import User from './user.model.js';
import City from './city.model.js';
import Hotel from './hotel.model.js';
import Image from './image.model.js';
import Booking from './booking.model.js';
import Review from './review.model.js';

// Associations
City.hasMany(Hotel, { foreignKey: 'cityId' });
Hotel.belongsTo(City, { foreignKey: 'cityId' });

Hotel.hasMany(Image, { foreignKey: 'hotelId' });
Image.belongsTo(Hotel, { foreignKey: 'hotelId' });

User.hasMany(Booking, { foreignKey: 'userId' });
Booking.belongsTo(User, { foreignKey: 'userId' });
Hotel.hasMany(Booking, { foreignKey: 'hotelId' });
Booking.belongsTo(Hotel, { foreignKey: 'hotelId' });

User.hasMany(Review, { foreignKey: 'userId' });
Review.belongsTo(User, { foreignKey: 'userId' });
Hotel.hasMany(Review, { foreignKey: 'hotelId' });
Review.belongsTo(Hotel, { foreignKey: 'hotelId' });

export {
	sequelize,
	User,
	City,
	Hotel,
	Image,
	Booking,
	Review
};
