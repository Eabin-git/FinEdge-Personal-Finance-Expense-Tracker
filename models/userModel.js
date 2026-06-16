const fs = require('fs').promises;
const path = require('path');
const usersfilepath = path.join(__dirname, '../data/users.json');//without this path also it was working check on that later


class userModel {
    static async getAllUsers() {
        try {
            const data = await fs.readFile(usersfilepath,'utf-8');
            return JSON.parse(data);
        }
        catch(error) {
            throw error;
        }
    }

    static async getUserByEmail(email) {
        const data = await this.getAllUsers();
        const user_email=data.find(u=>u.email === email);
        return user_email;
    }//optional not mandatory

    static async getUserById(id) {
            const data=await this.getAllUsers();
            const user_id=data.find(u=>u.id === id);
            return user_id;
    }

    static async createUser(userData) {
        const users = await this.getAllUsers();
        const newUser = {
            id: `u${users.length +1}`,
            name: userData.name,
            email: userData.email,
            password: userData.password,
            createdAt: new Date().toISOString()
        };
        users.push(newUser);
        // const filePath = path.join(__dirname, '../data/users.json');
        await fs.writeFile(usersfilepath, JSON.stringify(users));
        return newUser;
    }

}

module.exports = userModel;