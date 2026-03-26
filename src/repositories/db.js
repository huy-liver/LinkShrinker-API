const fs = require('fs').promises;
const path = require('path');
require('dotenv').config();

const dbPath = path.resolve(process.cwd(), process.env.MOCK_FILE_DB_PATH || './data/db.json');

// Đọc dữ liệu từ file
const readDB = async () => {
    try {
        const data = await fs.readFile(dbPath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        // Nếu chưa có file thì khởi tạo mặc định
        if (error.code === 'ENOENT') {
            const defaultData = { users: [], urls: [] };
            await writeDB(defaultData);
            return defaultData;
        }
        throw error;
    }
};

// Ghi dữ liệu xuống file
const writeDB = async (data) => {
    await fs.writeFile(dbPath, JSON.stringify(data, null, 2), 'utf8');
};

module.exports = {
    readDB,
    writeDB
};
