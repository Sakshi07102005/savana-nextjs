const express = require('express');
const router = express.Router();
const { getCart, addItemToCart, removeItemFromCart } = require('../controllers/cartController');
const { protect } = require('../middleware/auth');

router.route('/')
    .get(protect, getCart)
    .post(protect, addItemToCart);

router.route('/:productId')
    .delete(protect, removeItemFromCart);

module.exports = router;
