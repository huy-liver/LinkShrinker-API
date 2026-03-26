const express = require('express');
const router = express.Router();
const urlController = require('../controllers/urlController');
const { protect, optionalAuth } = require('../middlewares/authMiddleware');
const { shortenLimiter } = require('../middlewares/rateLimiter');

// POST /api/shorten: Cho phép optional Auth (nếu đăng nhập thì ghi nhận userId)
router.post('/shorten', shortenLimiter, optionalAuth, urlController.shorten);

// GET /api/urls/:shortCode/stats: Xem thống kê (ai cũng xem được)
router.get('/urls/:shortCode/stats', urlController.getStats);

// GET /api/urls: Danh sách url của user (bắt buộc đăng nhập)
router.get('/urls', protect, urlController.getUserUrls);

// DELETE /api/urls/:shortCode: Xóa URL (bắt buộc đăng nhập)
router.delete('/urls/:shortCode', protect, urlController.deleteUrl);

module.exports = router;
