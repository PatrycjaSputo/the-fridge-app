import express from 'express';
import { getLists, createList, addItemToList, toggleItemStatus } from '../controllers/listController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.use(authMiddleware); // Zabezpieczamy!

router.get('/', getLists);
router.post('/', createList);
router.post('/:listId/items', addItemToList);
router.put('/:listId/items/:itemId', toggleItemStatus);

export default router;