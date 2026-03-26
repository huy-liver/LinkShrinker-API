const { readDB, writeDB } = require('./db');

class UrlRepository {
    async findAll(userId = null) {
        const db = await readDB();
        let urls = db.urls;
        if (userId) {
            urls = urls.filter(u => u.userId === userId);
        }
        return urls;
    }

    async findByShortCode(shortCode) {
        const db = await readDB();
        return db.urls.find(u => u.shortCode === shortCode);
    }

    async create(urlData) {
        const db = await readDB();
        const newUrl = {
            id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
            ...urlData,
            createdAt: new Date().toISOString()
        };
        db.urls.push(newUrl);
        await writeDB(db);
        return newUrl;
    }

    async incrementClick(shortCode) {
        const db = await readDB();
        const urlIndex = db.urls.findIndex(u => u.shortCode === shortCode);
        if (urlIndex !== -1) {
            db.urls[urlIndex].clicks += 1;
            await writeDB(db);
            return db.urls[urlIndex];
        }
        return null;
    }

    async delete(shortCode, userId) {
        const db = await readDB();
        const initialLength = db.urls.length;
        db.urls = db.urls.filter(u => !(u.shortCode === shortCode && u.userId === userId));
        
        if (db.urls.length < initialLength) {
            await writeDB(db);
            return true; // Deleted successfully
        }
        return false; // Not found or not owned
    }
}

module.exports = new UrlRepository();
