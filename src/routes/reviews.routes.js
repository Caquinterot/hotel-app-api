import { Router } from 'express';
import * as reviewsCtrl from '../controllers/reviews.controller.js';
import auth from '../middlewares/auth.js';

const router = Router();

router.get('/', reviewsCtrl.listReviews);
router.post('/', auth, reviewsCtrl.createReview);
router.delete('/:id', auth, reviewsCtrl.deleteReview);
router.put('/:id', auth, reviewsCtrl.updateReview);

export default router;
