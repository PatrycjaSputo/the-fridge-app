import express from 'express';
import { getHistory, addHistory } from '../controllers/historyController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/', getHistory);
router.post('/', addHistory);

export default router;