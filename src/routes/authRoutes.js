const express = require('express');
const { register, login } = require('../controllers/authController');

//Get router reference
const router = express.Router();

//register router
router.post('/register', register);

//login router
router.post('/login', login);

module.exports = router;
