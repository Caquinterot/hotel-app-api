import { Review, Hotel, User } from '../models/index.js';

export const listReviews = async (req, res) => {
  const { hotelId, offset = 0, perPage = 10 } = req.query;
  const where = {};
  if (hotelId) where.hotelId = hotelId;

  const reviews = await Review.findAll({
    where,
    offset: parseInt(offset),
    limit: parseInt(perPage),
    include: [
      { model: User, attributes: ['id', 'firstName', 'lastName', 'email'] },
      { model: Hotel, attributes: ['id', 'name'] }
    ]
  });
  res.json(reviews);
};

export const createReview = async (req, res) => {
  const { id: userId } = req.user;
  const { rating, comment, hotelId } = req.body;
  const review = await Review.create({ rating, comment, userId, hotelId });
  res.status(201).json(review);
};

export const deleteReview = async (req, res) => {
  const { id } = req.params;
  const review = await Review.findByPk(id);
  if (!review) return res.status(404).json({ message: 'Review not found' });
  await review.destroy();
  res.status(204).send();
};

export const updateReview = async (req, res) => {
  const { id } = req.params;
  const review = await Review.findByPk(id);
  if (!review) return res.status(404).json({ message: 'Review not found' });
  const { rating, comment } = req.body;
  review.rating = rating ?? review.rating;
  review.comment = comment ?? review.comment;
  await review.save();
  res.json(review);
};
