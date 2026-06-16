const { AppError } = require('../middleware/errorHandler');
const Auth = require('../middleware/auth');
const userModel = require('../models/userModel');

class userService {
    static async registerUser(userData) {
        if (!userData.name || !userData.password || !userData.email) {
            throw new AppError(400, 'All fields are required');
        }
        const existingUser = await userModel.getUserByEmail(userData.email);
        if (existingUser) {
            throw new AppError(409, 'User already exists');
        }
        const user = await userModel.createUser(userData);
        return user;
    }

    static async login(email, password) {
        if (!email || !password) {
            throw new AppError(400, 'Email and password are required');
        }
        const user = await userModel.getUserByEmail(email);
        if (!user || user.password !== password) {
            throw new AppError(401, 'Invalid email or password');
        }
        const token = Auth.generateToken(user);
        return { token, user: { id: user.id, name: user.name, email: user.email } };
    }

    static async getAllUsers() {
        return await userModel.getAllUsers();
    }

    static async getuserprofile(id) {
        const user = await userModel.getUserById(id);
        if (!user) {
            throw new AppError(404, 'User not found');
        }
        return user;
    }
}

module.exports = userService;