import { Router } from 'express';
import * as imagesCtrl from '../controllers/images.controller.js';
import auth from '../middlewares/auth.js';
import upload from '../middlewares/upload.js';

const router = Router();

router.get('/', auth, imagesCtrl.listImages);
router.post('/', auth, imagesCtrl.createImage);
router.post('/upload', auth, upload.single('image'), imagesCtrl.uploadImage);
router.delete('/:id', auth, imagesCtrl.deleteImage);

export default router;

