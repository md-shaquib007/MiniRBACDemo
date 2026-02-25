const jwt = require('jsonwebtoken');

const verifyJWT = async (req, res, next) => {
    let token = '';
    let authHeader = req.headers.Authorization || req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer')) {
        token = authHeader.split(' ')[1];

        if (!token) {
            return res.status(401).json({ message: `No token available, authorization denied` });
        }

        try {
            const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
            req.user = decodedToken.user;
            console.log('The decoded user is : ', req.user);
            next();
        } catch (error) {
            res.status(400).json({ message: `Token is not valid` });
        }
    } else {
        return res.status(401).json({ message: `No token available, authorization denied` });
    }
};

module.exports = verifyJWT;
