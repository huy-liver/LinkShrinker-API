const { readDB, writeDB } = require('./db');

class UserRepository {
    async findAll() {
        const db = await readDB();
        return db.users;
    }

    async findById(id) {
        const db = await readDB();
        return db.users.find(u => u.id === id);
    }

    async findByEmail(email) {
        const db = await readDB();
        return db.users.find(u => u.email === email);
    }

    async create(userData) {
        const db = await readDB();
        const newUser = {
            id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
            ...userData,
            createdAt: new Date().toISOString()
        };
        db.users.push(newUser);
        await writeDB(db);
        return newUser;
    }
}

module.exports = new UserRepository();
