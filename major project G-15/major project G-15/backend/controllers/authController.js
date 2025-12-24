const bcrypt = require('bcrypt');
const User = require('../models/user');

// For signup
module.exports.signup = async (req, res) => {
    const { username, email, password } = req.body;

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ username, email, password: hashedPassword });
        await user.save();

        res.redirect('/login-page.html');

    } catch (error) {
        console.error("Signup error:", error);
        res.status(500).json({ message: 'Error during signup' });
    }
};

module.exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password);

        res.redirect('/index.html');
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
