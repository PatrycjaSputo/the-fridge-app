const express = require('express');
const router = express.Router();
const foodController = require('../controllers/foodController');
const authMiddleware = require('../middlewares/authMiddleware');

// Secure route with middleware
router.use(authMiddleware); 

router.get('/', foodController.getFood);
router.post('/', foodController.addFood);

module.exports = router;