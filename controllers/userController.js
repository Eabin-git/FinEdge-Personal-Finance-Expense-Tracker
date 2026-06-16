const userservice = require('../services/userService');

class usercontroller {
    static async register(req, res, next) {
        try {
            const user = await userservice.registerUser(req.body);
            res.status(201).json({ message: 'User registered successfully', user });
        } catch (error) {
            next(error);
        }
    }

    static async login(req, res, next) {
        try {
            const result = await userservice.login(req.body.email, req.body.password);
            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }

    static async getAllUsers(req, res, next) {
        try {
            const users = await userservice.getAllUsers();
            res.status(200).json({ users });
        } catch (error) {
            next(error);
        }
    }

    static async getProfile(req, res, next) {
        try {
            const userProfile = await userservice.getuserprofile(req.user.id);
            res.status(200).json({ user: userProfile });
        } catch (error) {
            next(error);
        }
    }

    static async getuserprofile(req, res, next) {
        try {
            const userId = req.params.id;
            const userProfile = await userservice.getuserprofile(userId);
            res.status(200).json({ user: userProfile });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = usercontroller;