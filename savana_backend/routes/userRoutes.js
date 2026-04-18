const express = require('express');
const router = express.Router();
const { registerUser, authUser, getUserProfile, toggleWishlist, googleAuth } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.post('/register', registerUser);
router.post('/login', authUser);
router.post('/google', googleAuth);
router.route('/profile').get(protect, getUserProfile);
router.route('/wishlist').post(protect, toggleWishlist);

module.exports = router;
