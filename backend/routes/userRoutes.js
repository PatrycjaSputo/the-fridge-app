import express from 'express';
import { getSettings, updateSettings } from '../controllers/userController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/settings', getSettings);
router.put('/settings', updateSettings);

export default router;