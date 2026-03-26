const jwt = require('jsonwebtoken');
require('dotenv').config();

const protect = (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Lấy token từ header
            token = req.headers.authorization.split(' ')[1];

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'super_secret_key_12345');

            // Gán thông tin user vào request (chỉ cần userId)
            req.user = decoded;

            next();
        } catch (error) {
            res.status(401).json({ success: false, error: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ success: false, error: 'Not authorized, no token' });
    }
};

// Middleware hỗ trợ optional Auth (nếu có token thì gán, không thì thôi)
const optionalAuth = (req, res, next) => {
    let token;
    
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'super_secret_key_12345');
            req.user = decoded;
        } catch (error) {
            // Không làm gì, bỏ qua token hỏng
        }
    }
    next();
};

module.exports = { protect, optionalAuth };
