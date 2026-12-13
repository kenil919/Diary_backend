const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {

    try {

        const authHeader = req.headers.authorization;
        const headerToken = authHeader?.startsWith('Bearer ')
            ? authHeader.split(' ')[1]
            : null;
        const cookieToken = req.cookies?.diary_token;
        const token = headerToken || cookieToken;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Access Denied. No token provided'
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = {
            ...decoded,
            id: decoded.sub,
            sub: decoded.sub,
        };

        next();

    } catch (error) {

        console.log('JWT Verification Error:', error.message);

        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token'
        });
    }
};

module.exports = authMiddleware;