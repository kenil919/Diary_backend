const jwt =  require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    try{
        const token = req.cookies.diary_token;

        if(!token){
            return res.status(401).json({
                success: false,
                message: 'Access Denied. No token provided'
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = {
            id: decoded.sub,
            sub: decoded.sub
        };

        next();

    } catch(error){
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token'
        });
    }
};
 

module.exports = authMiddleware;
