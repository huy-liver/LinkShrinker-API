const urlService = require('../services/urlService');

class UrlController {
    // [POST] /api/shorten
    async shorten(req, res, next) {
        try {
            const { originalUrl } = req.body;
            // Nếu có req.user (từ optionalAuth) thì lấy userId
            const userId = req.user ? req.user.id : null;
            
            const result = await urlService.shortenUrl(originalUrl, userId);
            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }

    // [GET] /api/urls/:shortCode/stats
    async getStats(req, res, next) {
        try {
            const { shortCode } = req.params;
            const result = await urlService.getStats(shortCode);
            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }

    // [GET] /api/urls
    async getUserUrls(req, res, next) {
        try {
            const userId = req.user.id;
            const result = await urlService.getUserUrls(userId);
            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }

    // [DELETE] /api/urls/:shortCode
    async deleteUrl(req, res, next) {
        try {
            const { shortCode } = req.params;
            const userId = req.user.id;
            const result = await urlService.deleteUrl(shortCode, userId);
            res.status(204).send(); // 204 No Content
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new UrlController();
