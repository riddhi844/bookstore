// routes/wishlistRoutes.js
const express = require('express');
const router = express.Router();
const { addToWishlist, getWishlist } = require('../controllers/wishlistController');

// Add a book to the wishlist
router.post('/add', addToWishlist);

// Get the wishlist for a specific user
router.get('/:userId', getWishlist);
app.get('/wishlist', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'wishlist-page.html'));
});


module.exports = router;
