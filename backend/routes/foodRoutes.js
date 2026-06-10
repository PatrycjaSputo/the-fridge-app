import express from 'express';
import { getFood, addFood, updateAmount } from '../controllers/foodController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = express.Router();
router.use(authMiddleware);

router.get('/', getFood);
router.post('/', addFood);
router.put('/:id', updateAmount);

export default router;