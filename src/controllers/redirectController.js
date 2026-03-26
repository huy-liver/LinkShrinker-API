const urlRepository = require('../repositories/urlRepository');

class RedirectController {
    // [GET] /:shortCode
    async handleRedirect(req, res, next) {
        try {
            const { shortCode } = req.params;

            // Tìm và tăng click
            const urlObj = await urlRepository.incrementClick(shortCode);

            if (!urlObj) {
                return res.status(404).json({ success: false, error: 'URL Not Found' });
            }

            // Thực hiện redirect nguyên bản (301)
            return res.redirect(301, urlObj.originalUrl);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new RedirectController();
