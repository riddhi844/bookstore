// models/wishlist.js
const mongoose = require('mongoose');

const WishlistSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    books: [
        {
            title: { type: String, required: true },
            author: { type: String, required: true },
            price: { type: Number, required: true },
            category: { type: String, required: true },
            rating: { type: Number, required: true },
            image: { type: String, required: true },
        }
    ]
});

module.exports = mongoose.model('Wishlist', WishlistSchema);
