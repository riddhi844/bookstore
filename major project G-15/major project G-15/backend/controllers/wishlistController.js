// controllers/wishlistController.js
const Wishlist = require('../models/wishlist');

// Add a book to the wishlist
exports.addToWishlist = async (req, res) => {
    const { userId, book } = req.body;

    try {
        let wishlist = await Wishlist.findOne({ userId });

        if (!wishlist) {
            wishlist = new Wishlist({
                userId,
                books: [book],
            });
        } else {
            wishlist.books.push(book);
        }

        await wishlist.save();
        res.status(200).json({ message: 'Book added to wishlist', wishlist });
    } catch (error) {
        res.status(500).json({ message: 'Error adding book to wishlist', error });
    }
};

// Get a user's wishlist
exports.getWishlist = async (req, res) => {
    const { userId } = req.params;

    try {
        const wishlist = await Wishlist.findOne({ userId });

        if (!wishlist) {
            return res.status(404).json({ message: 'Wishlist not found' });
        }

        res.status(200).json({ wishlist });
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving wishlist', error });
    }
};
