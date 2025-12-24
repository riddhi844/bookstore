const User = require('../models/user'); // Import the User model

// Get user profile
const getUserProfile = async (req, res) => {
    try {
        const user = await User.findOne({ email: req.params.email });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({
            username: user.username,
            email: user.email,
            profilePic: user.profilePic,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching user data' });
    }
};

// Update user profile
const updateUserProfile = async (req, res) => {
    try {
        const { username, email } = req.body;
        const updatedData = { username, email };

        if (req.file) {
            updatedData.profilePic = req.file.filename; // Assuming a file upload middleware like multer
        }

        const user = await User.findOneAndUpdate(
            { email: req.params.email },
            updatedData,
            { new: true } // Return the updated user
        );

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({ message: 'Profile updated successfully', user: updatedData });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error saving user data' });
    }
};

module.exports = {
    getUserProfile,
    updateUserProfile,
};
