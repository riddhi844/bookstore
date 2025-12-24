const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController'); // Import your controller

// Route to get user profile
router.get('/:email', profileController.getUserProfile);

// Route to update user profile
router.put('/:email', profileController.updateUserProfile);

module.exports = router;
