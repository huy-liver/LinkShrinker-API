const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/userRepository');
require('dotenv').config();

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'super_secret_key_12345', {
        expiresIn: '30d',
    });
};

class AuthService {
    async register(email, password) {
        if (!email || !password) {
            const err = new Error('Please provide email and password');
            err.statusCode = 400;
            throw err;
        }

        const userExists = await userRepository.findByEmail(email);
        if (userExists) {
            const err = new Error('User already exists');
            err.statusCode = 400;
            throw err;
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await userRepository.create({
            email,
            password: hashedPassword
        });

        if (newUser) {
            return {
                _id: newUser.id,
                email: newUser.email,
                token: generateToken(newUser.id)
            };
        } else {
            const err = new Error('Invalid user data');
            err.statusCode = 400;
            throw err;
        }
    }

    async login(email, password) {
        if (!email || !password) {
            const err = new Error('Please provide email and password');
            err.statusCode = 400;
            throw err;
        }

        const user = await userRepository.findByEmail(email);

        if (user && (await bcrypt.compare(password, user.password))) {
            return {
                _id: user.id,
                email: user.email,
                token: generateToken(user.id)
            };
        } else {
            const err = new Error('Invalid email or password');
            err.statusCode = 401;
            throw err;
        }
    }
}

module.exports = new AuthService();
