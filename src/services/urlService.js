const urlRepository = require('../repositories/urlRepository');
const { generateShortCode } = require('../utils/generateShortCode');
const { isValidUrl } = require('../utils/validators');

class UrlService {
    async shortenUrl(originalUrl, userId = null) {
        if (!originalUrl) {
            const err = new Error('Please provide originalUrl');
            err.statusCode = 400;
            throw err;
        }

        if (!isValidUrl(originalUrl)) {
            const err = new Error('Invalid URL format. Must be http or https');
            err.statusCode = 400;
            throw err;
        }

        let shortCode;
        let isUnique = false;
        
        // Tạo shortCode ngẫu nhiên và kiểm tra trùng lập
        while (!isUnique) {
            shortCode = generateShortCode();
            const existingUrl = await urlRepository.findByShortCode(shortCode);
            if (!existingUrl) {
                isUnique = true;
            }
        }

        const newUrl = await urlRepository.create({
            originalUrl,
            shortCode,
            clicks: 0,
            userId
        });

        // Trả về full URL
        let port = process.env.PORT || 3000;
        let shortUrl = `http://localhost:${port}/${shortCode}`;
        
        return { shortUrl, originalUrl, shortCode, id: newUrl.id };
    }

    async getStats(shortCode) {
        const urlObj = await urlRepository.findByShortCode(shortCode);
        if (!urlObj) {
            const err = new Error('URL Not Found');
            err.statusCode = 404;
            throw err;
        }
        return {
            originalUrl: urlObj.originalUrl,
            shortCode: urlObj.shortCode,
            clicks: urlObj.clicks,
            createdAt: urlObj.createdAt
        };
    }

    async getUserUrls(userId) {
        return await urlRepository.findAll(userId);
    }

    async deleteUrl(shortCode, userId) {
        const success = await urlRepository.delete(shortCode, userId);
        if (!success) {
            const err = new Error('URL Not Found or you are not authorized to delete it');
            err.statusCode = 404;
            throw err;
        }
        return { message: 'Deleted successfully' };
    }
}

module.exports = new UrlService();
