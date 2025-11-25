import { Hotel, Review, City } from '../models/index.js';
import { Op } from 'sequelize';

export const listHotels = async (req, res) => {
  const { cityId, name } = req.query;
  const where = {};
  if (cityId) where.cityId = cityId;
  if (name) where.name = { [Op.iLike]: `%${name}%` };

  const hotels = await Hotel.findAll({ where, include: { model: City, attributes: ['id', 'name'] } });
  
  // Add average rating for each hotel
  const hotelsWithAverage = await Promise.all(hotels.map(async (hotel) => {
    const reviews = await Review.findAll({ where: { hotelId: hotel.id } });
    const average = reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;
    return { ...hotel.toJSON(), average };
  }));

  res.json(hotelsWithAverage);
};

export const getHotel = async (req, res) => {
  const { id } = req.params;
  const hotel = await Hotel.findByPk(id, { include: { model: City, attributes: ['id', 'name'] } });
  if (!hotel) return res.status(404).json({ message: 'Hotel not found' });
  
  const reviews = await Review.findAll({ where: { hotelId: hotel.id } });
  const average = reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;

  res.json({ ...hotel.toJSON(), average });
};

export const createHotel = async (req, res) => {
  const { name, description, price, address, lat, lon, cityId } = req.body;
  const hotel = await Hotel.create({ name, description, price, address, lat, lon, cityId });
  res.status(201).json(hotel);
};

export const deleteHotel = async (req, res) => {
  const { id } = req.params;
  const hotel = await Hotel.findByPk(id);
  if (!hotel) return res.status(404).json({ message: 'Hotel not found' });
  await hotel.destroy();
  res.status(204).send();
};

export const updateHotel = async (req, res) => {
  const { id } = req.params;
  const hotel = await Hotel.findByPk(id);
  if (!hotel) return res.status(404).json({ message: 'Hotel not found' });
  const { name, description, price, address, lat, lon, cityId } = req.body;
  hotel.name = name ?? hotel.name;
  hotel.description = description ?? hotel.description;
  hotel.price = price ?? hotel.price;
  hotel.address = address ?? hotel.address;
  hotel.lat = lat ?? hotel.lat;
  hotel.lon = lon ?? hotel.lon;
  hotel.cityId = cityId ?? hotel.cityId;
  await hotel.save();
  res.json(hotel);
};
