import { Router } from 'express';
import usersRoutes from './users.routes.js';
import citiesRoutes from './cities.routes.js';
import hotelsRoutes from './hotels.routes.js';
import bookingsRoutes from './bookings.routes.js';
import reviewsRoutes from './reviews.routes.js';
import imagesRoutes from './images.routes.js';

const router = Router();

router.use('/users', usersRoutes);
router.use('/cities', citiesRoutes);
router.use('/hotels', hotelsRoutes);
router.use('/bookings', bookingsRoutes);
router.use('/reviews', reviewsRoutes);
router.use('/images', imagesRoutes);

export default router;
