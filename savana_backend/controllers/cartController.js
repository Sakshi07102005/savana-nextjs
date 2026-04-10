const Cart = require('../models/Cart');

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res, next) => {
    try {
        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            cart = await Cart.create({ user: req.user._id, items: [] });
        }
        res.json(cart);
    } catch (error) {
        next(error);
    }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
const addItemToCart = async (req, res, next) => {
    try {
        const { product, name, qty, price, img } = req.body;
        let cart = await Cart.findOne({ user: req.user._id });

        if (!cart) {
            cart = await Cart.create({
                user: req.user._id,
                items: [{ product, name, qty, price, img }]
            });
        } else {
            const existingItemIndex = cart.items.findIndex(i => i.product.toString() === product);
            if (existingItemIndex >= 0) {
                cart.items[existingItemIndex].qty += qty;
            } else {
                cart.items.push({ product, name, qty, price, img });
            }
            await cart.save();
        }
        res.json(cart);
    } catch (error) {
        next(error);
    }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:productId
// @access  Private
const removeItemFromCart = async (req, res, next) => {
    try {
        let cart = await Cart.findOne({ user: req.user._id });
        if (cart) {
            cart.items = cart.items.filter(i => i.product.toString() !== req.params.productId);
            await cart.save();
            res.json(cart);
        } else {
            res.status(404);
            throw new Error('Cart not found');
        }
    } catch (error) {
        next(error);
    }
};

module.exports = { getCart, addItemToCart, removeItemFromCart };
