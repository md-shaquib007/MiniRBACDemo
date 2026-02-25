const express = require('express');
const verifyJWT = require('../middlewares/authMiddleware');
const authorizeRole = require('../middlewares/roleMiddleware');

const router = express.Router();

//Only admin can access
router.get('/admin', verifyJWT, authorizeRole('admin'), async (req, res) => {
    res.json({ message: `Welcome Admin` });
});

//Admin and manager can access
router.get('/manager', verifyJWT, authorizeRole('admin', 'manager'), async (req, res) => {
    res.json({ message: `Welcome Manager` });
});

//Admin, Manager and User can access
router.get('/user', verifyJWT, authorizeRole('admin', 'manager', 'user'), async (req, res) => {
    res.json({ message: `Welcome User` });
});

module.exports = router;
