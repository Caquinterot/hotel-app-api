import { Router } from 'express';
import * as bookingsCtrl from '../controllers/bookings.controller.js';
import auth from '../middlewares/auth.js';

const router = Router();

router.get('/', auth, bookingsCtrl.listBookings);
router.post('/', auth, bookingsCtrl.createBooking);
router.delete('/:id', auth, bookingsCtrl.deleteBooking);
router.put('/:id', auth, bookingsCtrl.updateBooking);

export default router;
