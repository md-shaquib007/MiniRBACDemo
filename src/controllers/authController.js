const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const register = async (req, res) => {
    try {
        const { username, password, role } = req.body;

        const user = await User.findOne({ username });
        if (user) {
            return res.status(409).json({ message: `User already exists with name : ${username}` });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ username, password: hashedPassword, role });

        await newUser.save();
        res.status(201).json({ message: `User registerd with username : ${username}` });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: `Something went wrong in saving new user`,
        });
    }
};

const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await User.findOne({ username });
        if (!user) {
            return res.status(409).json({ message: `User not found with name : ${username}` });
        }

        const isMatched = await bcrypt.compare(password, user.password);
        if (!isMatched) {
            return res.status(401).json({ message: `Password didn't matched` });
        }

        //token
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role,
            },
            process.env.ACCESS_TOKEN_SECRET,
            {
                expiresIn: process.env.ACCESS_TOKEN_EXPIRY || '12h',
            }
        );

        res.status(201).json({
            message: `User logedIn successfully with name : ${username}`,
            token,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: `Something went wrong in login with username`,
        });
    }
};

module.exports = {
    register,
    login,
};
