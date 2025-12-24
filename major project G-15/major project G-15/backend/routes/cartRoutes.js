// routes/cartRoutes.js

const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');

router.get('/', cartController.getCartItems);          // GET cart items
router.post('/add', cartController.addItemToCart);     // POST add item to cart
router.post('/remove', cartController.removeItemFromCart); // POST remove item from cart

module.exports = router;
