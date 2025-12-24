const multer = require('multer');
const path = require('path');

// Set up storage options
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './uploads'); // Adjust path as needed
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname)); // Rename file to avoid conflicts
    }
});

const upload = multer({ storage: storage });

module.exports = upload;
