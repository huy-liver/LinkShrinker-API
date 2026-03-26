const rateLimit = require('express-rate-limit');

// Theo yêu cầu: giới hạn 100 request/IP/phút cho endpoint shorten
const shortenLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 phút
    max: 100, // Giới hạn 100 request/IP
    message: {
        error: 'Too many requests from this IP, please try again after a minute.'
    },
    standardHeaders: true, // Trả lại header RateLimit-*
    legacyHeaders: false // Disable the X-RateLimit-* headers
});

module.exports = { shortenLimiter };
