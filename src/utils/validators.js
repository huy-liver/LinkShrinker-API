const isValidUrl = (urlStr) => {
    try {
        const url = new URL(urlStr);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (_) {
        return false;
    }
};

module.exports = { isValidUrl };
