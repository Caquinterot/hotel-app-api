import { Booking, Hotel, User } from '../models/index.js';

export const listBookings = async (req, res) => {
  const { id: userId } = req.user;
  const bookings = await Booking.findAll({
    where: { userId },
    include: [
      { model: User, attributes: ['id', 'firstName', 'lastName', 'email'] },
      { model: Hotel, attributes: ['id', 'name', 'price', 'address'] }
    ]
  });
  res.json(bookings);
};

export const createBooking = async (req, res) => {
  const { id: userId } = req.user;
  const { checkIn, checkOut, hotelId } = req.body;
  const booking = await Booking.create({ checkIn, checkOut, userId, hotelId });
  res.status(201).json(booking);
};

export const deleteBooking = async (req, res) => {
  const { id } = req.params;
  const booking = await Booking.findByPk(id);
  if (!booking) return res.status(404).json({ message: 'Booking not found' });
  await booking.destroy();
  res.status(204).send();
};

export const updateBooking = async (req, res) => {
  const { id } = req.params;
  const booking = await Booking.findByPk(id);
  if (!booking) return res.status(404).json({ message: 'Booking not found' });
  const { checkIn, checkOut } = req.body;
  booking.checkIn = checkIn ?? booking.checkIn;
  booking.checkOut = checkOut ?? booking.checkOut;
  await booking.save();
  res.json(booking);
};
