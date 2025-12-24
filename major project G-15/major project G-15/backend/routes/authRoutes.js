const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const path = require('path');

router.post('/signup', authController.signup);

router.get('/signup', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/signup-page.html'));
});


router.post('/login', authController.login);

router.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/login-page.html'));
});


module.exports = router;
