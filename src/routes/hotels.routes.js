import { Router } from 'express';
import * as hotelsCtrl from '../controllers/hotels.controller.js';
import auth from '../middlewares/auth.js';

const router = Router();

router.get('/', hotelsCtrl.listHotels);
router.get('/:id', hotelsCtrl.getHotel);
router.post('/', auth, hotelsCtrl.createHotel);
router.delete('/:id', auth, hotelsCtrl.deleteHotel);
router.put('/:id', auth, hotelsCtrl.updateHotel);

export default router;
