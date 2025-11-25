import { Router } from 'express';
import * as citiesCtrl from '../controllers/cities.controller.js';
import auth from '../middlewares/auth.js';

const router = Router();

router.get('/', citiesCtrl.listCities);
router.post('/', auth, citiesCtrl.createCity);
router.delete('/:id', auth, citiesCtrl.deleteCity);
router.put('/:id', auth, citiesCtrl.updateCity);

export default router;
